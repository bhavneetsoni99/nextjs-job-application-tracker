"use server"

import { getSession } from "../auth/auth";
import { revalidatePath } from "next/cache";
import connectDB from "../db";
import { Board, Column, JobApplication } from "../models";

interface JobApplicationData {
  company: string;
  position: string;
  location?: string;
  notes?: string;
  salary?: string;
  jobUrl?: string;
  columnId: string;
  boardId: string;
  tags?: string[];
  description?: string;
  order?: number;
}

export async function createJobApplication(data: JobApplicationData){
    const session = await getSession()

    if(!session?.user){
        return {error: "unauthorized"}
    }

    await connectDB()
    if(!data.company || !data.position || !data.columnId || !data.boardId){
        return {error: 'missing required fields'}
    }

    const board = await Board.findOne({_id: data.boardId, userId: session.user.id})

    if(!board){
        return {error: "Board not found"}
    }


    const maxOrder = (await JobApplication.findOne({columnId: data.columnId}).sort({order: -1}).select("order").lean()) as { order: number } | null;
    const jobApplication = await JobApplication.create({
        ...data,
        userId: session.user.id,
        status: 'applied',
        order: maxOrder? maxOrder.order+1 : 0
    })

    const column = await Column.findOne({_id: data.columnId, boardId: data.boardId})

    if(!column){
        return {error: "Column not found"}
    }

    await Column.findByIdAndUpdate(data.columnId, {
        $push: { jobApplications: jobApplication._id },
    })

   revalidatePath("/dashboard");

  return { data: JSON.parse(JSON.stringify(jobApplication)) };


}

export async function updateJobApplication(jobId: string, updates: Partial<JobApplicationData>){
    const session = await getSession()
    if(!session?.user) return {error: "Unauthorized"}
    await connectDB()
    const job = await JobApplication.findById(jobId)
    if(!job) return {error: "Job not found"}

    const currentColumnId = job.columnId.toString()
    const newColumnId = updates.columnId?.toString()
    if(!newColumnId) return {error: "Invalid column"}

    if(updates.columnId && updates.columnId !== currentColumnId){
        await Column.findByIdAndUpdate(currentColumnId, {
            $pull: {jobApplications: jobId}
        })

        let newOrderValue: number;

        const jobsInTargetColumn = await JobApplication.find({columnId: newColumnId, _id: {$ne: jobId}})
        .sort({order: 1}).lean()

        if(updates.order !== undefined && updates.order !== null){
            newOrderValue = updates.order * 100;
            const jobsThatNeedToShift = jobsInTargetColumn.slice(updates.order);
            
            for (const job of jobsThatNeedToShift) {
                await JobApplication.findByIdAndUpdate(job._id, {
                $set: { order: job.order + 100 },
                });
            }
        }else {
            if (jobsInTargetColumn.length > 0) {
                    const lastJobOrder =
                    jobsInTargetColumn[jobsInTargetColumn.length - 1].order || 0;
                    newOrderValue = lastJobOrder + 100;
            } else {
                newOrderValue = 0;
            }
        }
        updates.columnId = newColumnId;
        updates.order = newOrderValue;

        await Column.findByIdAndUpdate(newColumnId, {
            $push: { jobApplications: jobId },
        });
    } else if (updates.order !== undefined && updates.order !== null) {
    const otherJobsInColumn = await JobApplication.find({
      columnId: currentColumnId,
      _id: { $ne: jobId },
    })
      .sort({ order: 1 })
      .lean();

    const currentJobOrder = job.order || 0;
    const currentPositionIndex = otherJobsInColumn.findIndex(
      (job) => job.order > currentJobOrder
    );
    const oldPositionindex =
      currentPositionIndex === -1
        ? otherJobsInColumn.length
        : currentPositionIndex;

    const newOrderValue = updates.order * 100;

    if (updates.order < oldPositionindex) {
      const jobsToShiftDown = otherJobsInColumn.slice(updates.order, oldPositionindex);

      for (const job of jobsToShiftDown) {
        await JobApplication.findByIdAndUpdate(job._id, {
          $set: { order: job.order + 100 },
        });
      }
    } else if (updates.order > oldPositionindex) {
      const jobsToShiftUp = otherJobsInColumn.slice(oldPositionindex, updates.order);
      for (const job of jobsToShiftUp) {
        const newOrder = Math.max(0, job.order - 100);
        await JobApplication.findByIdAndUpdate(job._id, {
          $set: { order: newOrder },
        });
      }
    }

    updates.order = newOrderValue;
  }

  const updated = await JobApplication.findByIdAndUpdate(jobId, updates, {
    new: true,
  });

  revalidatePath("/dashboard");

  return { data: JSON.parse(JSON.stringify(updated)) };
    
}

export async function deleteJobApplication(jobId: string) {
    const session = await getSession()
    if(!session?.user || !session.user.id) return {error: "Unauthorized"}

    const jobApplication = await JobApplication.findById(jobId);
    if(!jobApplication) return {error: "Not found"}
    if(jobApplication.userId !== session.user.id) return {error: "Unauthorized"}

    await Column.findByIdAndUpdate(jobApplication.columnId, {
        $pull: { jobApplications: jobId }
    });


    await JobApplication.deleteOne({ _id: jobId });
    revalidatePath("/dashboard");

    return {data: null};
}


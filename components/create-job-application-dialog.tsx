'use client'
import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import { jobSchema } from "@/lib/schemas";
import { createJobApplication } from "@/lib/actions/job-applications";

interface CreateJobApplicationDialogProps{
     columnId: string;
     boardId: string;
     onCreated: () => void;
}

export default function CreateJobApplicationDialog({columnId, boardId, onCreated}: CreateJobApplicationDialogProps ){
    const [open, setOpen] = useState(false)
    
    async function handleAction(formData: FormData): Promise<void> {

        const rawData = Object.fromEntries(formData.entries());
        const parsed = jobSchema.safeParse(rawData);

        if (!parsed.success) {

            return;
        }

        try{
            const result = await createJobApplication({...parsed.data, tags: parsed.data.tags?.split(',').map(t => t.trim()).filter(t => t.length > 0), columnId, boardId})
            if(!result.error){
                setOpen(false)
            }
        }catch(e){
            console.error(e)
        }
    }

    return (
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
            <Button variant="outline">
                <Plus />
                Add Job
            </Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Add Job Application</DialogTitle>
                <DialogDescription>Track a new job application</DialogDescription>
            </DialogHeader>
            <form action={handleAction} id="job-application">
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="space-y-2">
                        <Label htmlFor="company" aria-required className="text-gray-700">Company*</Label>
                        <Input type="text" required id="company" name="company" className="border-gray-300 focus:border-primary focus:ring-primary"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="position" aria-required className="text-gray-700">Position*</Label>
                        <Input type="text" required id="position" name="position" className="border-gray-300 focus:border-primary focus:ring-primary"/>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="space-y-2">
                        <Label htmlFor="location" aria-required className="text-gray-700">Location</Label>
                        <Input type="text" id="location" name="location" className="border-gray-300 focus:border-primary focus:ring-primary"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="salary" aria-required className="text-gray-700">Salary</Label>
                        <Input type="text" id="salary" name="salary" placeholder="e.g. $100K- $150K" className="border-gray-300 focus:border-primary focus:ring-primary"/>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="space-y-2 w-full">
                        <Label htmlFor="jobUrl" aria-required className="text-gray-700">Job URL</Label>
                        <Input type="text" id="jobUrl" name="jobUrl" placeholder="https://" className="border-gray-300 focus:border-primary focus:ring-primary w-f flex-1"/>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="space-y-2 w-full">
                        <Label htmlFor="tags" aria-required className="text-gray-700">Tags (comma-separated)</Label>
                        <Input type="text" id="tags" name="tags" placeholder="React, Typescript" className="border-gray-300 focus:border-primary focus:ring-primary"/>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="space-y-2 w-full">
                        <Label htmlFor="description" aria-required className="text-gray-700">Description</Label>
                        <Textarea rows={4} id="description" name="description" placeholder="Brief Description" className="border-gray-300 focus:border-primary focus:ring-primary w-full"/>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="space-y-2 w-full">
                        <Label htmlFor="notes" aria-required className="text-gray-700">Notes</Label>
                        <Textarea rows={4} id="notes" name="notes" placeholder="Brief Description" className="border-gray-300 focus:border-primary focus:ring-primary w-full"/>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button"variant="outline" onClick={()=>setOpen(false)}>Cancel</Button>
                    <Button type="submit">Add Application</Button>
                </DialogFooter>
            </form>
        </DialogContent>
    </Dialog>
    ) 
}
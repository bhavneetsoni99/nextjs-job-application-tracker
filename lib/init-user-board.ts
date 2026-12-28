import connectDB from "./db"
import {Board, Column} from './models'

const DEFAULT_COLUMNS = [
    {name: 'Wish List'},
    {name: 'Applied', order: 1},
    {name: 'Interviewing', order: 2},
    {name: 'Offer', order: 3},
    {name: 'Rejected', order: 4},


]

export async function initializeUserBoard(userId: string){
    try {
        const db = await connectDB()
        const existingBoard = await Board.findOne({name: "Job Hunt", userId})
        if(!existingBoard){
            const board = await Board.create({
                name: "Job Hunt",
                userId,
                columns:[]
            })
            const columns = await Promise.all(DEFAULT_COLUMNS.map(c =>
                Column.create({...c, boardId: board._id, jobApplication: []})
            ))
            board.columns = columns.map(c => c._id)
            await board.save()
            return board
        }
        return existingBoard
    } catch (err){
        throw err;
    }
}
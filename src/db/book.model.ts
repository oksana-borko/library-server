import mongoose, { Schema, InferSchemaType } from 'mongoose';
import { BookGenres, BookStatus } from '../model/Book.ts';

const PickRecordSchema = new Schema({
    reader: { type: String, required: true },
    pick_date: { type: String, required: true },
    return_date: { type: String, default: null },
}, { _id: false });

const BookSchema = new Schema({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: {
        type: String,
        enum: Object.values(BookGenres),
        required: true
    },
    status: {
        type: String,
        enum: Object.values(BookStatus),
        required: true,
        default: BookStatus.ON_STOCK
    },
    pickList: { type: [PickRecordSchema], default: [] }
}, { timestamps: true });

export type BookDoc = InferSchemaType<typeof BookSchema>;
export const BookModel = mongoose.model<BookDoc>('Book', BookSchema);

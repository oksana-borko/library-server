import { LibServiceAsync } from './libServiceAsync.ts';
import { Book, BookGenres, BookStatus } from '../model/Book.ts';
import { BookModel } from '../db/book.model.ts';
import { HttpError } from '../errorHandler/HttpError.ts';

export class LibServiceImplMongo implements LibServiceAsync {
    async addBook(book: Book): Promise<boolean> {
        const exist = await BookModel.findOne({ id: book.id }).lean();
        if (exist) return false;
        await BookModel.create(book);
        return true;
    }

    async getAllBooks(): Promise<Book[]> {
        const docs = await BookModel.find().lean();
        return docs as Book[];
    }

    async getBooksByGenre(genre: BookGenres): Promise<Book[]> {
        const docs = await BookModel.find({ genre }).lean();
        return docs as Book[];
    }

    async pickUpBook(id: string, reader: string): Promise<void> {
        const doc = await BookModel.findOne({ id });
        if (!doc) throw new HttpError(404, `Book with id ${id} not found`);
        if (doc.status !== BookStatus.ON_STOCK) throw new HttpError(409, 'No this book on stock');

        doc.status = BookStatus.ON_HAND;
        doc.pickList.push({
            pick_date: new Date().toDateString(),
            reader,
            return_date: null
        });
        await doc.save();
    }

    async removeBook(id: string): Promise<Book> {
        const doc = await BookModel.findOneAndDelete({ id }).lean();
        if (!doc) throw new HttpError(404, `Book with id ${id} not found`);
        return doc as Book;
    }

    async returnBook(id: string): Promise<void> {
        const doc = await BookModel.findOne({ id });
        if (!doc) throw new HttpError(404, `Book with id ${id} not found`);
        if (doc.status !== BookStatus.ON_HAND) throw new HttpError(409, 'This book is on stock');

        doc.status = BookStatus.ON_STOCK;
        if (doc.pickList.length === 0) throw new HttpError(409, 'Pick list is empty');
        const last = doc.pickList[doc.pickList.length - 1];
        if (last.return_date) throw new HttpError(409, 'Already returned');
        last.return_date = new Date().toDateString();
        await doc.save();
    }
}

export const libServiceMongo = new LibServiceImplMongo();

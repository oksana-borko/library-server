import { Response, Request } from 'express';
import { Book, BookDto } from '../model/Book.ts';
import { convertBookDtoToBook, getGenre } from '../utils/tools.ts';
import { HttpError } from '../errorHandler/HttpError.ts';
import { libService } from '../services/index.ts';

export const getBooksByGenre = async (req: Request, res: Response) => {
    const { genre } = req.query;
    const genre_upd = getGenre(genre as string);
    const result = await libService.getBooksByGenre(genre_upd);
    res.json(result);
};

export const returnBook = async (req: Request, res: Response) => {
    const { id } = req.query;
    await libService.returnBook(id as string);
    res.send('Book returned');
};

export const pickUpBook = async (req: Request, res: Response) => {
    const { id, reader } = req.query;
    await libService.pickUpBook(id as string, reader as string);
    res.send(`Book picked by ${reader}`);
};

export const addBook = async (req: Request, res: Response) => {
    const dto = req.body as BookDto;
    const book: Book = convertBookDtoToBook(dto);
    const ok = await libService.addBook(book);
    if (ok) res.status(201).json(book);
    else throw new HttpError(409, 'Book not added. Id conflict');
};

export const getAllBooks = async (req: Request, res: Response) => {
    const result = await libService.getAllBooks();
    res.json(result);
};

export const removeBook = async (req: Request, res: Response) => {
    const { id } = req.query;
    const result = await libService.removeBook(id as string);
    res.json(result);
};

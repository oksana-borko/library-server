import express from 'express';
import * as controller from '../controllers/bookControllerFunc.ts';
import { bodyValidation } from '../validation/bodyValidation.ts';
import { BookDtoSchema } from '../validation/joiSchemas.ts';
import { asyncHandler } from '../utils/asyncHandler.ts';

export const bookRouter = express.Router();

bookRouter.get('/', asyncHandler(controller.getAllBooks));
bookRouter.post('/', bodyValidation(BookDtoSchema), asyncHandler(controller.addBook));
bookRouter.delete('/', asyncHandler(controller.removeBook));
bookRouter.patch('/pickup', asyncHandler(controller.pickUpBook));
bookRouter.patch('/return', asyncHandler(controller.returnBook));
bookRouter.get('/genre', asyncHandler(controller.getBooksByGenre));

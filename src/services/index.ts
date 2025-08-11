import { libServiceEmbedded } from './libServiceImplEmbedded.ts';
import { libServiceMongo } from './libServiceImplMongo.ts';
import type { LibServiceAsync } from './libServiceAsync.ts';

const embeddedAsyncAdapter: LibServiceAsync = {
    addBook: async (b) => libServiceEmbedded.addBook(b),
    removeBook: async (id) => libServiceEmbedded.removeBook(id),
    pickUpBook: async (id, r) => libServiceEmbedded.pickUpBook(id, r),
    returnBook: async (id) => libServiceEmbedded.returnBook(id),
    getAllBooks: async () => libServiceEmbedded.getAllBooks(),
    getBooksByGenre: async (g) => libServiceEmbedded.getBooksByGenre(g),
};

export const libService: LibServiceAsync =
    process.env.USE_MONGO === 'true' ? libServiceMongo : embeddedAsyncAdapter;

import {prisma} from '../lib/prisma';
import type { BookModel as Book } from '../generated/prisma/models/Book';

export async function getBooksByCategory(category: string) {
    return prisma.book.findMany({
        where: { category },
        include: { 
            publisher: { select: { name: true } },
            bookAuthors: {
                select: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                            bio: true,
                        }
                    }
                }
            }
        },
        omit: { publisherID: true }
    });
}

export async function getAllBooks() {
    return prisma.book.findMany({
        include: { 
            publisher: { select: { name: true } },
            bookAuthors: {
                select: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                            bio: true,
                        }
                    }
                }
            }
        },
        omit: { publisherID: true }
    });
}

export async function addBook(newBook: Book) {
    return prisma.book.create({
        data: {
            category: newBook.category,
            title: newBook.title,
            description: newBook.description,
            published_date: newBook.published_date,
            pages: newBook.pages,
            isbn: newBook.isbn,
            publisherID: newBook.publisherID
        },
        include: { 
            publisher: { select: { name: true } },
            bookAuthors: {
                select: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                            bio: true,
                        }
                    }
                }
            }
        },
        omit: { publisherID: true }
    });
}

export async function getBookById(id: number) {
    return prisma.book.findUnique({
        where: { id },
        include: { 
            publisher: { select: { name: true } },
            bookAuthors: {
                select: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                            bio: true,
                        }
                    }
                }
            }
        },
        omit: { publisherID: true }
    });
}

export async function getAllBooksWithPublisher() {
    return prisma.book.findMany({
        include: { 
            publisher: { select: { name: true } },
            bookAuthors: {
                select: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                            bio: true,
                        }
                    }
                }
            }
        },
        omit: { publisherID: true }
    });
}

export async function getBooksByAuthor(authorId: number) {
    return prisma.book.findMany({
        where: {
            bookAuthors: {
                some: { authorId }
            }
        },
        include: {
            publisher: { select: { name: true } },
            bookAuthors: {
                select: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                            bio: true,
                        }
                    }
                }
            }
        },
        omit: { publisherID: true }
    });
}

export async function getAllAuthors() {
    return prisma.author.findMany({
        include: {
            bookAuthors: {
                include: {
                    book: {
                        select: {
                            id: true,
                            title: true,
                            isbn: true,
                        }
                    }
                }
            }
        }
    });
}
import { PrismaService } from '../prisma.service';
import { CreateBoardDto } from './dto/create-board.dto';
export declare class BoardsController {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateBoardDto): import(".prisma/client").Prisma.Prisma__BoardClient<{
        title: string;
        id: number;
        userId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        user: {
            id: number;
            email: string;
            password: string;
        };
    } & {
        title: string;
        id: number;
        userId: number;
    })[]>;
}
//# sourceMappingURL=boards.controller.d.ts.map
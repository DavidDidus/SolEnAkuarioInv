import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecipeDto } from './dto/recipe.dto';

@Injectable()
export class RecipeService {

    constructor(private prisma: PrismaService) {}

    createRecipe(data: CreateRecipeDto) {
        // Expecting data to contain a productId that references an existing Product
        const { productId, ...rest } = data as any;
        return this.prisma.recipe.create({
            data: {
                ...rest,
                product: {
                    connect: { id: productId },
                },
            },
        });
    }

    updateRecipe(id: string, data: CreateRecipeDto) {
        // Map productId (if present) to the nested connect shape required by Prisma
        const { productId, ...rest } = data as any;
        const prismaData: any = { ...rest };
        if (productId) {
            prismaData.product = { connect: { id: productId } };
        }

        return this.prisma.recipe.update({
            where: { id },
            data: prismaData,
        });
    }

}

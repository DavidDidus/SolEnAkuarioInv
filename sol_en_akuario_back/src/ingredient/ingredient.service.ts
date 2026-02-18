import { Injectable } from '@nestjs/common';
import { CreateIngredientDto } from './dto/ingredient.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class IngredientService {
    constructor (private prisma: PrismaService) {}

    createIngredient(createIngredientDto: CreateIngredientDto) {
        return this.prisma.ingredient.create({
            data: createIngredientDto,
        });
    }

    updateIngredient(id: string, updateIngredientDto: CreateIngredientDto) {
        return this.prisma.ingredient.update({
            where: { id },
            data: updateIngredientDto,
        });
    }

    findAllIngredients() {
        return this.prisma.ingredient.findMany();
    }

    findIngredientById(id: string) {
        return this.prisma.ingredient.findUnique({
            where: { id },
        });
    }

    deleteIngredient(id: string) {
        return this.prisma.ingredient.delete({
            where: { id },
        });
    }

}
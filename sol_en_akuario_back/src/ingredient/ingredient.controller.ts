import { Controller, Delete } from '@nestjs/common';
import { Post, Body, Get,Put, Param } from '@nestjs/common';
import { CreateIngredientDto } from './dto/ingredient.dto';
import { IngredientService } from './ingredient.service';

@Controller('ingredient')
export class IngredientController {
    constructor(private ingredientService: IngredientService) {}

    @Post()
    create(@Body() createIngredientDto: CreateIngredientDto) {
        return this.ingredientService.createIngredient(createIngredientDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateIngredientDto: CreateIngredientDto) {
    return this.ingredientService.updateIngredient(id, updateIngredientDto);
    }

    @Get()
    findAll() {
        return this.ingredientService.findAllIngredients();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.ingredientService.findIngredientById(id);
    }
    
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.ingredientService.deleteIngredient(id);
    }
}

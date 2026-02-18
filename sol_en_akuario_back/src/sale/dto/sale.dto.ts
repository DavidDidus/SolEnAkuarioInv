export class CreateSaleDto {
    id: string;
    date: Date;
    totalAmount: number;
    items: Array<{ productId: string; quantity: number; price: number }>;
}
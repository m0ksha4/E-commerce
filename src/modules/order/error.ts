import { BadRequestException,  } from "@nestjs/common";

export const quantityGraterThanStock =new BadRequestException('Quantity is grater than the product stock')

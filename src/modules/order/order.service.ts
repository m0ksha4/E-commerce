import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ProductRepository } from 'src/models/product/product.repository';
import { productNotFound } from '../product/error';
import { quantityGraterThanStock } from './error';
import { TOrder } from 'src/models/order/order.schema';
import { Types } from 'mongoose';
import { OrderStatusEnum, paymentmethodEnum } from 'src/common/enums';
import { OrderRepository } from 'src/models/order/order.repository';
import { ConfigService } from '@nestjs/config';


@Injectable()
export class OrderService {
  constructor(
    private readonly productRepo:ProductRepository,
    private readonly orderRepo:OrderRepository,
  private readonly configService:ConfigService){}
  async create(createOrderDto: CreateOrderDto) {
   //1.check product exist
const productExsit = await this.productRepo.getOne({_id:createOrderDto.productId})
    if(!productExsit){throw productNotFound}
   //2.check product stock
   if(createOrderDto.quantity > productExsit.stock ){
    throw quantityGraterThanStock
   }
   //3.todo : check  address related user
   //4 prepar Data
   const preparedObj={
 orderId : String(Math.floor(Math.random() * 10000 + 99999) ),
 addressId:new Types.ObjectId(createOrderDto.address),
    orderItems:[
      {
        pId:new Types.ObjectId(createOrderDto.productId),
        pName:productExsit.name,
        quantity:createOrderDto.quantity,
        pDiscount:productExsit.discount,
        pFinalPrice:productExsit.finalPrice,
        pPrice:productExsit.price,
        subTotal:createOrderDto.quantity * productExsit.finalPrice
      }
    ],
    paymentMethod:createOrderDto.paymentMethod,

    status:createOrderDto.paymentMethod == paymentmethodEnum.COD 
    ? OrderStatusEnum.placed 
    : OrderStatusEnum.pending ,

    subTotal:createOrderDto.quantity * productExsit.finalPrice,

    fees:createOrderDto.paymentMethod == paymentmethodEnum.COD ? 20 : 0,

    total:
  createOrderDto.quantity * productExsit.finalPrice +
  (createOrderDto.paymentMethod == paymentmethodEnum.COD ? 20 : 0)

   }

   if(createOrderDto.paymentMethod == paymentmethodEnum.COD && preparedObj.total > 20000) {
    throw new BadRequestException('can not proceed this order with COD')
   }
   //5.if paymentMethod == COD
   const createdOrder = await this.orderRepo.create(preparedObj)
   if(createOrderDto.paymentMethod == paymentmethodEnum.COD){
    return createdOrder
   }

   //6.create order into DB => Status => placed
   //7. if vise => payment getWay integration
   const body = {

  merchantId: 'MID-48201-989',

  paymentType: 'credit',

  amount: String(preparedObj.total),

  currency: 'egp',

  order: createdOrder._id,

  type: 'one-time',

  allowedMethods: 'card, wallet',

  enable3DS: true,

  serverWebhook: 'http://localhost:3000/order/webhook', // todo

  merchantRedirect: 'https://google.com',

  failureRedirect: false,

  description: 'pay for your Order',
  interactionSource: 'ECOMMERCE',

  expireAt: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
  customer: { reference: 'moheamedEbrahim@gmail.com' },
  }
  


  const res  = await fetch('https://test-api.kashier.io/v3/payment/sessions', {
  method: 'POST',

  headers: {

  'Content-Type': 'application/json',
  'api-key': this.configService.get('kashier').apiKey,
  Authorization: this.configService.get('kashier').apiSecret,
  },

  body: JSON.stringify(body),
  
  })

  return { createdOrder, kashierRes: await res.json() };


 }

  findAll() {
    return `This action returns all order`;
  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminRepository } from 'src/models/admin/admin.repository';
import { Admin, adminSchema } from 'src/models/admin/admin.schema';
import { CustomerRepository } from 'src/models/customer/customer.repository';
import { Customer, customerSchema } from 'src/models/customer/customer.schema';
import { SellerRepository } from 'src/models/seller/seller,repository';
import { Seller, sellerSchema } from 'src/models/seller/seller.schema';
import { UserRepository } from 'src/models/user/user.repository';
import { userSchema } from 'src/models/user/user.schema';

@Module({
    //register models to shared moduel
    imports:[
        MongooseModule.forFeature(
            [{
                name:'User',
                schema:userSchema,
                discriminators:[
                    {name:Admin.name,schema:adminSchema},
                    {name:Seller.name,schema:sellerSchema},
                    {name:Customer.name,schema:customerSchema}
                ]
            }]
        )
    ],
    controllers:[],
    providers:[UserRepository,CustomerRepository,AdminRepository,SellerRepository],
    exports:[UserRepository,CustomerRepository,AdminRepository,SellerRepository]
})
export class UserMongoModule {}

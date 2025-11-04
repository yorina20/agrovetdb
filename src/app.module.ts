import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SupplierModule } from './supplier/supplier.module';
import { EntryModule } from './entry/entry.module';
import { EntrydetailModule } from './entrydetail/entrydetail.module';
import { ProductModule } from './product/product.module';
import { SubcategoryModule } from './subcategory/subcategory.module';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { ExitModule } from './exit/exit.module';
import { ExitdetailModule } from './exitdetail/exitdetail.module';
import { UnitModule } from './unit/unit.module';
import { ProductpresentationModule } from './productpresentation/productpresentation.module';
import { CategoryModule } from './category/category.module';
import { KardexModule } from './kardex/kardex.module';
import { BatchModule } from './batch/batch.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'admin',
  database: 'agrovet',
  autoLoadEntities: true,
  synchronize: true,
  }),
    SupplierModule,
    EntryModule,
    EntrydetailModule,
    BatchModule,
    ProductModule,
    CategoryModule,
    SubcategoryModule,
    UserModule,
    RoleModule,
    ExitModule,
    ExitdetailModule,
    UnitModule,
    ProductpresentationModule,
    KardexModule,
    NotificationModule,
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

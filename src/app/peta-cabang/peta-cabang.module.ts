import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { PetaCabangPageRoutingModule } from './peta-cabang-routing.module';

import { PetaCabangPage } from './peta-cabang.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PetaCabangPageRoutingModule
  ],
  declarations: [PetaCabangPage]
})
export class PetaCabangPageModule {}

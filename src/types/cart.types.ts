export type Guitar = {
    id: number;
    name: string;
    image: string;
    description: string;
    price: number;
};

export type CartItem = Guitar & {
    quantity: number;
};

// export type GuitarID = Pick<Guitar, 'id'>;
// export type GuitarID2 = Guitar['id'];

// // Otra forma de definir el tipo CartItem usando Pick para seleccionar solo las propiedades necesarias de Guitar
// export type CartItem3 = Pick<Guitar, 'id' | 'name' | 'price'> & {
//     quantity: number;
// };

// // Otra forma de definir el tipo CartItem usando Omit para omitir las propiedades innecesarias de Guitar
// export type CartItem4 = Omit<Guitar, 'id' | 'name' | 'price'> & {
//     quantity: number;
// };

// export interface CartItem2 extends Guitar {
//     quantity: number;
// }



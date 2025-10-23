import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Child } from './child/child';
import { PagesHeader } from '../pages-header/pages-header';

@Component({
  selector: 'app-home',
  imports: [Child, PagesHeader],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  parentData = 'Hello From Parent';
  childData = '';

  displayData(data: string): void {
    this.childData = data;
  }

  allProducts = {
    results: 56,
    metadata: {
      currentPage: 1,
      numberOfPages: 6,
      limit: 10,
      nextPage: 2,
    },
    data: [
      {
        sold: 22005,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403397482-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403397482-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403397483-3.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403397485-4.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 18,
        _id: '6428ebc6dc1175abc65ca0b9',
        title: 'Woman Shawl',
        slug: 'woman-shawl',
        description: 'Material\tPolyester Blend\nColour Name\tMulticolour\nDepartment\tWomen',
        quantity: 225,
        price: 191,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403397402-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.8,
        createdAt: '2023-04-02T02:43:18.400Z',
        updatedAt: '2025-10-23T11:27:09.856Z',
        id: '6428ebc6dc1175abc65ca0b9',
      },
      {
        sold: 4.565875507206704e305,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403266805-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403266806-3.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403266806-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403266807-4.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 18,
        _id: '6428eb43dc1175abc65ca0b3',
        title: 'Woman Shawl',
        slug: 'woman-shawl',
        description: 'Material\tPolyester Blend\nColour Name\tMulticolour\nDepartment\tWomen',
        quantity: 220,
        price: 149,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403266739-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.8,
        createdAt: '2023-04-02T02:41:07.506Z',
        updatedAt: '2025-10-23T11:27:09.856Z',
        id: '6428eb43dc1175abc65ca0b3',
      },
      {
        sold: 3.0643459779910765e303,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403156555-3.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403156555-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403156554-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403156556-4.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 18,
        _id: '6428ead5dc1175abc65ca0ad',
        title: 'Woman Shawl',
        slug: 'woman-shawl',
        description: 'Material\tPolyester Blend\nColour Name\tMulticolour\nDepartment\tWomen',
        quantity: 220,
        price: 149,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680403156501-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.8,
        createdAt: '2023-04-02T02:39:17.204Z',
        updatedAt: '2025-10-23T11:51:22.508Z',
        id: '6428ead5dc1175abc65ca0ad',
      },
      {
        sold: 21443,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402838330-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402838331-3.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402838332-4.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402838331-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402838332-5.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 18,
        _id: '6428e997dc1175abc65ca0a1',
        title: 'Woman Shawl',
        slug: 'woman-shawl',
        description: 'Material\tPolyester Blend\nColour Name\tMulticolour\nDepartment\tWomen',
        quantity: 220,
        price: 149,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402838276-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.8,
        createdAt: '2023-04-02T02:33:59.274Z',
        updatedAt: '2025-10-23T13:27:27.538Z',
        id: '6428e997dc1175abc65ca0a1',
      },
      {
        sold: 6.848813260810056e307,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402563676-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402563676-3.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402563677-4.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402563675-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402563677-5.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 10,
        _id: '6428e884dc1175abc65ca096',
        title: 'Woman Shawl',
        slug: 'woman-shawl',
        description: 'Material\tPolyester Blend\nColour Name\tBeige\nDepartment\tWomen',
        quantity: 228,
        price: 349,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402563605-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.2,
        createdAt: '2023-04-02T02:29:24.696Z',
        updatedAt: '2025-10-23T11:14:42.398Z',
        id: '6428e884dc1175abc65ca096',
      },
      {
        sold: null,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402411883-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402411883-3.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402411883-1.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 10,
        _id: '6428e7ecdc1175abc65ca090',
        title: 'Woman Bordeaux Long Sleeve Blouse BORDEAUX',
        slug: 'woman-bordeaux-long-sleeve-blouse-bordeaux',
        description: 'ShellFabric1 Cotton 65% Polyester 35%',
        quantity: 228,
        price: 499,
        priceAfterDiscount: 349,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402411833-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.2,
        createdAt: '2023-04-02T02:26:52.509Z',
        updatedAt: '2025-10-23T11:13:28.808Z',
        id: '6428e7ecdc1175abc65ca090',
      },
      {
        sold: 7999,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402296306-3.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402296305-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402296305-2.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 5,
        _id: '6428e778dc1175abc65ca08a',
        title: 'Woman Brown Long Sleeve Tunic LT.CAMEL',
        slug: 'woman-brown-long-sleeve-tunic-lt.camel',
        description: 'ShellFabric1 Cotton 65% Polyester 35%',
        quantity: 229,
        price: 499,
        priceAfterDiscount: 359,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680402295928-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.7,
        createdAt: '2023-04-02T02:24:56.975Z',
        updatedAt: '2025-10-23T11:13:28.808Z',
        id: '6428e778dc1175abc65ca08a',
      },
      {
        sold: 7840,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401893496-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401893496-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401893497-4.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401893496-3.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 5,
        _id: '6428e5e6dc1175abc65ca084',
        title: 'Woman Standart Fit Knitted Cardigan',
        slug: 'woman-standart-fit-knitted-cardigan',
        description: 'Material\tPolyester Blend\nColour Name\tBeige\nDepartment\tWomen',
        quantity: 222,
        price: 499,
        priceAfterDiscount: 449,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401893316-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.8,
        createdAt: '2023-04-02T02:18:14.346Z',
        updatedAt: '2025-10-23T11:14:42.398Z',
        id: '6428e5e6dc1175abc65ca084',
      },
      {
        sold: 7353,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401672624-2.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401672623-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401672624-3.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 5,
        _id: '6428e509dc1175abc65ca07e',
        title: 'Relaxed Fit Knitted Joggers Lilac',
        slug: 'relaxed-fit-knitted-joggers-lilac',
        description: 'Colour Name\tPink\nDepartment\tWomen\nMaterial Composition\tPolyester Blend',
        quantity: 222,
        price: 499,
        priceAfterDiscount: 189,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401672268-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.8,
        createdAt: '2023-04-02T02:14:33.277Z',
        updatedAt: '2025-10-23T08:58:12.185Z',
        id: '6428e509dc1175abc65ca07e',
      },
      {
        sold: 7640,
        images: [
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401528923-1.jpeg',
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401528924-2.jpeg',
        ],
        subcategory: [
          {
            _id: '6407f1bcb575d3b90bf95797',
            name: "Women's Clothing",
            slug: "women's-clothing",
            category: '6439d58a0049ad0b52b9003f',
          },
        ],
        ratingsQuantity: 6,
        _id: '6428e479dc1175abc65ca078',
        title: 'Woman Socks',
        slug: 'woman-socks',
        description: 'Colour Name\tPink\nDepartment\tWomen\nMaterial Composition\tPolyester Blend',
        quantity: 117,
        price: 199,
        imageCover:
          'https://ecommerce.routemisr.com/Route-Academy-products/1680401528864-cover.jpeg',
        category: {
          _id: '6439d58a0049ad0b52b9003f',
          name: "Women's Fashion",
          slug: "women's-fashion",
          image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
        },
        brand: {
          _id: '64089bbe24b25627a253158b',
          name: 'DeFacto',
          slug: 'defacto',
          image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
        },
        ratingsAverage: 4.3,
        createdAt: '2023-04-02T02:12:09.566Z',
        updatedAt: '2025-10-23T09:14:23.155Z',
        id: '6428e479dc1175abc65ca078',
      },
    ],
  };
}

#!/usr/bin/env node
import { Command } from 'commander';
const program = new Command();
import fs from 'fs/promises';

const file = './data/products.json';

program
    .command('add')
    .description("add product")
    .argument('name')
    .argument('description')
    .argument('date')
    .argument('category')
    .option('--isExpire')
    .action(async (name, description, date, category, options) => {
        try {
            let readData = await fs.readFile(file, 'utf-8')
            let parsedData = JSON.parse(readData || '[]')
            
            const lastIndex = parsedData[parsedData.length - 1]?.id || 0;
            const newProd = {
                id: lastIndex + 1,
                name,
                description,
                date,
                category,
                ...(options.isExpire ?  { isExpired: new Date(date) < new Date() } : {})
            }
            
            parsedData.push(newProd);
            await fs.writeFile(file, JSON.stringify(parsedData, null, 2))
            
        } catch (error) {
            console.log(error.message);
        }
    });


    program
    .command('list')
    .description('list all products')
    .action(async () => {
        try {
            let readData = await fs.readFile(file, 'utf-8')
            let parsedData = JSON.parse(readData || '[]')
            parsedData.map(product => console.log(
                `${product.name}, ${product.description}, ${product.date}, ${product.category}`
            ))
        } catch (error) {
          console.log(error.message);
          return [];
        }
          
    })

    program
    .command('read')
    .description('read by id')
    .argument('id')
    .action(async (id) => {
          try {
            let readData = await fs.readFile(file, 'utf-8');
            let parsedData = JSON.parse(readData || '[]');

            const product = parsedData.find(prod => prod.id === Number(id));
            if(!product) {
                console.log('No such product');
            }
            console.log(product);
          } catch (error) {
            console.log(error.message);
            return null;
          }
    })

    program
        .command('delete')
        .description('delete product by id')
        .argument('id')
        .action(async (id) => {
           try {
                 let readData = await fs.readFile(file, 'utf-8');
                 if(readData.length === 0) {
                     readData = "[]";
                 }
                 let parsedData = JSON.parse(readData);
                 parsedData = parsedData.filter(prod => prod.id !== Number(id));
                 await fs.writeFile(file, JSON.stringify(parsedData, null, 2));
                 console.log(`Product with id ${id} deleted`);
           } catch (error) {
                 console.log(error.message);
                 return null;
           }
        })

    program
        .command('update')
        .description("update product")
        .argument('id')
        .argument('name')
        .argument('description')
        .argument('date')
        .argument('category')
        .option('--isExpire')
        .action(async (id, name, description, date, category, options) => {
              let readData = await fs.readFile(file, 'utf-8')
              let parsedData = JSON.parse(readData || '[]');

              const productIndex = parsedData.findIndex(prod => prod.id === Number(id));
              if(productIndex === -1) {
                console.log(`no product width id ${id}`);
                return;
              } else {
                const product = parsedData[productIndex];
                const updatedProduct = {...product, name, description, date, category, ...(options.isExpire ?  { isExpired: new Date(date) < new Date() } : {})};
                parsedData[productIndex] = updatedProduct;
                await fs.writeFile(file, JSON.stringify(parsedData, null, 2))
              }
        })

        program.parse()

const Product = require("../models/product");
const Category = require("../models/category");
const Color = require("../models/color")
const { unlinkSync } = require("fs");
const mongoose = require('mongoose');



class ProductController {


    create(data) {
        return new Promise((resolve, reject) => {
            try {
                console.log("data means" , data.created_by)
                let parsedOptions = [];

if (typeof data.options === "string") {
  parsedOptions = JSON.parse(data.options);
} else if (Array.isArray(data.options)) {
  parsedOptions = data.options;
}

                // const imageName = new Date().getTime() + Math.floor(Math.random() * 1900) + image.name;
                // const destination = "./public/image/product/" + imageName;
                console.log("data options are" , data)
                
                            const product = new Product({
  name: data.name,
  description: data.description,
  price: data.price,
  discount_percent: data.discount_percent,
  discount_price: data.discount_price,
//   image: imageName,
  category: data.category,
  venue: data.venue,

  // 🔹 Poll section
  question: data.question,
   options: parsedOptions.map(opt => ({
    text: opt.text,
    votes: opt.votes || 0
  })),

  createdBy: data.createdBy, // assuming you set user in middleware
  isActive: true
});

                            product.save()
                                .then(
                                    (success) => {
                                        resolve({
                                            msg: "Product Added",
                                            status: 1
                                        })
                                    }
                                ).catch(
                                    (error) => {
                                        console.log(error)
                                        reject({
                                            msg: "Unable to add product",
                                            status: 0
                                        })
                                    }
                                )
                        
            } catch (error) {
                () => {
                    reject({
                        msg: "Internal server error",
                        status: 0
                    })
                }
            }
        })
    }

    read(id, query) {
        return new Promise(
            async (resolve, reject) => {
                try {

                    let product = [];
                    product = await Product.find() ;
                    
                    resolve(
                        {
                            msg: "Product found",
                            product,
                            status: 1,
                            imageBaseUrl: "/image/product/"
                        }
                    )
                } catch (error) {
                    () => {
                        reject({
                            msg: "Internal server error",
                            status: 0
                        })
                    }
                }
            })
    }

    delete(id, image_name) {
        return new Promise(
            async (resolve, reject) => {
                try {
                    Product.deleteOne({ _id: id })
                        .then(
                            () => {
                                // unlinkSync(`./public/image/product/${image_name}`)
                                resolve(
                                    {
                                        msg: "Data deleted",
                                        status: 1
                                    }
                                )
                            }
                        ).catch(
                            (error) => {
                                console.log(error)
                                reject({
                                    msg: "Unable to delete",
                                    status: 0
                                })
                            }
                        )

                } catch (error) {
                    () => {
                        reject({
                            msg: "Internal server error",
                            status: 0
                        })
                    }
                }
            })
    }

    update(id, data, image) {
        return new Promise(
            async (resolve, reject) => {
                try {
                    if (image == null) {
                        Product.updateOne(
                            { _id: id },
                            {
                                name: data.name,
                                slug: data.slug,
                                price: data.price,
                                discount_percent: data.discount_percent,
                                discount_price: data.discount_price,
                                image: imageName,
                                category_id: data.category,
                                color: JSON.parse(data.color)
                            }
                        ).then(
                            () => {
                                resolve(
                                    {
                                        msg: "Data updated",
                                        status: 1
                                    }
                                )
                            }
                        ).catch(
                            () => {
                                reject({
                                    msg: "Unable to update data",
                                    status: 0
                                })
                            }
                        )

                    }
                    else {
                        // const imageName = new Date().getTime() + Math.floor(Math.random() * 1900) + image.name;
                        // const destination = "./public/image/product/" + imageName;
                        // image.mv(
                        //     destination,
                        //     (error) => {
                        //         if (!error) {
                        //             Product.updateOne({ _id: id }, { name: data.name, slug: data.slug, image: imageName })
                        //                 .then(
                        //                     () => {
                        //                         unlinkSync(`./public/image/color/${data.old_name}`);
                        //                         resolve(
                        //                             {
                        //                                 msg: "Data updated",
                        //                                 status: 1
                        //                             }
                        //                         )
                        //                     }
                        //                 ).catch(
                        //                     () => {
                        //                         reject({
                        //                             msg: "Unable to update data",
                        //                             status: 0
                        //                         })
                        //                     }
                        //                 )

                        //         } else {
                        //             reject({
                        //                 msg: "Unable to Update ",
                        //                 status: 0
                        //             })
                        //         }
                        //     }
                        // )

                    }
                } catch (error) {
                    () => {
                        reject({
                            msg: "Internal server error",
                            status: 0
                        })
                    }
                }
            })
    }

    changeStatus(id, new_status) {
        return new Promise(
            async (resolve, reject) => {
                try {
                    Product.updateOne(
                        { _id: id },
                        { status: new_status }
                    )
                        .then(
                            () => {
                                resolve(
                                    {
                                        msg: "Status Changed",
                                        status: 1
                                    }
                                )
                            }
                        ).catch(
                            () => {
                                reject({
                                    msg: "Unable to Change Status",
                                    status: 0
                                })
                            }
                        )
                } catch (error) {
                    () => {
                        reject({
                            msg: "Internal server error",
                            status: 0
                        })
                    }
                }
            })
    }



    changeCount(id) {
        return new Promise(
            async (resolve, reject) => {
                try {
                    Product.updateOne (
                        { _id: id },
                        { current_count : current_count + 1 }
                    )
                        .then(
                            () => {
                                resolve(
                                    {
                                        msg: "Status Changed",
                                        status: 1
                                    }
                                )
                            }
                        ).catch(
                            () => {
                                reject({
                                    msg: "Unable to Change Status",
                                    status: 0
                                })
                            }
                        )
                } catch (error) {
                    () => {
                        reject({
                            msg: "Internal server error",
                            status: 0
                        })
                    }
                }
            })
    }

}
module.exports = ProductController;
import React, { useContext, useEffect, useRef, useState } from 'react';
import Select from 'react-select';
import { Context } from '../../../Context/MainContext';
import makeAnimated from 'react-select/animated';
import { FileUploader } from "react-drag-drop-files";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useSelector } from 'react-redux';


const Add = () => {
    const nameRef = useRef();
    // const slugRef = useRef();
    const priceRef = useRef();
    const discountRef = useRef();
    const finalRef = useRef();

    const animatedComponents = makeAnimated();
    const [file, setFile] = useState(null);
    const [prodCategory, setProdCategory] = useState(null);
    const [prodColor, setProdColor] = useState(null);
    const handleChange = (file) => {
        setFile(file);
    };
    const removeHandler = (file) => {
        setFile(null)
    }

    const { colors, category, fetchCategory, fetchColor, API_BASE_URL, PRODUCT_BASE_URL, openToast } = useContext(Context);
    const navigator = useNavigate();

    const [pollQuestion, setPollQuestion] = useState("");
const [pollOptions, setPollOptions] = useState(["", "", "", ""]); // 4 empty options


    const user = useSelector(store => store.user); 

    useEffect(
        () => {
            fetchCategory();
            fetchColor();

        }, []
    )

    console.log("user is" , user)

//     const titleToslug = () => {
//   if (nameRef.current && slugRef.current) {
//     const slug = nameRef.current.value
//       .toLowerCase()
//       .trim()
//       .replaceAll(" ", "-")
//       .replaceAll("'", "");
//     slugRef.current.value = slug;
//   }
// };


    const ColorOptions = colors.map(
        (colors) => {
            return {
                label: colors.name,
                value: colors._id,
            }
        }
    )

    const CategoryOptions = category.map(
        (cat) => {
            return {
                label: cat.name,
                value: cat._id,
            }
        }
    )

    function calDiscount() {
        const price = priceRef.current.value;
        const discountPer = discountRef.current.value;
        if (price != "" && discountPer != "") {
            const d = price * (discountPer / 100);
            finalRef.current.value = price - d;
        }
        else {

        }
    }

    const formSubmitHandler = (event) => {
        console.log("user is bhai" , user)
        event.preventDefault();
        console.log(prodCategory, prodColor);
        const formData = new FormData();
        formData.append("name", event.target.name?.value);
        // formData.append("slug", event.target.slug?.value);
        formData.append("price", event.target.price?.value);
        formData.append("discount_percent", event.target.discount?.value);
        formData.append("discount_price", event.target.final_price?.value);
        formData.append("description", event.target.description?.value);
        formData.append("venue", event.target.venue?.value);
        formData.append("final_price", event.target.final_price?.value);
        // formData.append("image", file);
        formData.append("category", prodCategory);
        formData.append("question", pollQuestion);
        formData.append("createdBy", user.data._id);

  formData.append("options", JSON.stringify(
    pollOptions.map((opt) => ({ text: opt }))
  ));
        
        axios.post(API_BASE_URL + PRODUCT_BASE_URL + "/create", formData)
            .then(
                (success) => {
                    if (success.data.status == 1) {
                        openToast(success.data.msg, "success");
                        navigator("/admin/product");
                    } else {
                        openToast(success.data.msg, "error")
                    }
                }
            ).catch(
                (error) => {
                    console.log(error)
                    openToast("Client side error", "error")
                }
            )
        }
    
    return (
        <div>
            <div className="container mx-auto py-8">
                <h1 className="text-3xl font-semibold mx-8 pb-2">Add Product</h1>
                <form onSubmit={formSubmitHandler} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                    <div className='grid grid-cols-2 gap-8'>
                        <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="name"
                            >
                                Product Name
                            </label>
                            <input
                                name='name'
                                // onChange={titleToslug}
                                ref={nameRef}
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="name"
                                type="text"
                                placeholder="Product Name"
                            />
                        </div>
                        {/* <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="slug"
                            >
                                Product Slug
                            </label>
                            <input
                                name="slug"
                                ref={slugRef}
                                readOnly
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="slug"
                                type="text"
                                placeholder="Product Slug"
                            />
                        </div> */}

                        <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="price"
                            >
                                Venue
                            </label>
                            <input
                                
                                name='venue'
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="venue"
                                type="text"
                                placeholder="Venue"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="price"
                            >
                                Description
                            </label>
                            <input
                                name='description'
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="description"
                                type="text"
                                placeholder="Description"
                            />
                        </div>
                    <div className='grid grid-cols-3 gap-8'>
                        <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="price"
                            >
                                Price
                            </label>
                            <input
                                onChange={calDiscount}
                                ref={priceRef}
                                min={0}
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="price"
                                type="number"
                                placeholder="Price"
                            />
                        </div>
                        <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="discount"
                            >
                                Discount %
                            </label>
                            <input
                                onChange={calDiscount}
                                defaultValue={0}
                                min={0}
                                max={99}
                                ref={discountRef}
                                name='discount'
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="discount"
                                type="number"
                                placeholder=" Enter Discount %"
                            />
                        </div>
                        <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="final_price"
                            >
                                Final Price
                            </label>
                            <input
                                onChange={calDiscount}
                                ref={finalRef}
                                readOnly
                                name='final_price'
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="final_price"
                                type="number"
                                placeholder="Final Price"
                            />
                        </div>
                    </div>
                    <div className='grid grid-cols-2 gap-8'>
                        <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="category"
                            >
                                Category
                            </label>
                            <Select
                                onChange={(option) => {
                                    setProdCategory(option?.label)
                                }}
                                className="basic-single"
                                classNamePrefix="select"
                                isSearchable={true}
                                name="category"
                                options={CategoryOptions}
                            />
                        </div>
                        
                    </div>
                    

                    <div className='grid grid-cols-2 gap-8'>
                        {/* Poll Question */}

{/* Poll Question */}
<div className="mb-4">
  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="pollQuestion">
    Poll Question
  </label>
  <input
    name="pollQuestion"
    id="pollQuestion"
    type="text"
    value={pollQuestion}
    onChange={(e) => setPollQuestion(e.target.value)}
    placeholder="Enter your question"
    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
  />
</div>

{/* Poll Options */}
<div className="grid grid-cols-2 gap-4">
  {pollOptions.map((option, index) => (
    <div key={index} className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={`option${index}`}>
        Option {index + 1}
      </label>
      <input
        type="text"
        id={`option${index}`}
        value={option}
        onChange={(e) => {
          const newOptions = [...pollOptions];
          newOptions[index] = e.target.value;
          setPollOptions(newOptions);
        }}
        placeholder={`Enter option ${index + 1}`}
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
      />
    </div>
  ))}
</div>



                        
                    </div>

                    <div className="flex items-center justify-between">
                        <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600" >
                            Submit
                        </button>
                    </div>
                </form>
            </div>

        </div>
    );
}

export default Add;
       

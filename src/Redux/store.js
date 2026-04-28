import {configureStore} from "@reduxjs/toolkit"
import  ProductReducer from  "./Slice/productSlice"


 const store =configureStore({
    reducer:{
        product :ProductReducer
    },
})

export default store;
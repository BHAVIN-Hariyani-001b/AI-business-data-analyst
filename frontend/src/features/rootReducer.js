import { combineReducers } from "@reduxjs/toolkit";
import authSliceReducers from "../features/auth/authSlice";
import filesReducer from "../features/files/filesSlice.js";
import persistReducer from "redux-persist/es/persistReducer";
import storageDefault from "redux-persist/lib/storage";

const storage = storageDefault.default || storageDefault;

const persistConfigAuth = {
  key: "auth",
  storage,
};


const rootReducer = combineReducers({
  authSlice: persistReducer(persistConfigAuth,authSliceReducers),
  filesSlice: filesReducer,
});


export default rootReducer;

import { combineReducers } from "@reduxjs/toolkit";
import authSliceReducers from "../features/auth/authSlice";
import persistReducer from "redux-persist/es/persistReducer";
import storageDefault from "redux-persist/lib/storage";

const storage = storageDefault.default || storageDefault;

const persistConfigAuth = {
  key: "auth",
  storage,
};


const rootReducer = combineReducers({
  authSlice: persistReducer(persistConfigAuth,authSliceReducers),
});


export default rootReducer;

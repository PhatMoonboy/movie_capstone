import { configureStore } from "@reduxjs/toolkit";

import movieSlice from "./movies/index.js";
import userSlice from "./user/index.js";

export const store = configureStore({
  reducer: {
    movieSlice,
    userSlice,
    // La noi chua cac store cua ung dung
  },
});

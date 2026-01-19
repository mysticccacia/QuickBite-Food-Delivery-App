import { useDispatch, useSelector } from "react-redux";
import {
  addItem as addItemThunk,
  editItem as editItemThunk,
  getItemsByShop,
  deleteItem
} from "../redux/slices/itemSlice";

const useItems = () => {
  const dispatch = useDispatch();
  const itemState = useSelector((state) => state.item);

  return {
    ...itemState,

    // ✅ CORRECT: pass SINGLE object
    addItem: ({ shopId, payload }) =>
      dispatch(addItemThunk({ shopId, payload })).unwrap(),
    
    editItem: ({ shopId, itemId, payload }) =>
      dispatch(editItemThunk({ shopId, itemId, payload })).unwrap(),

    getItemsByShop: (shopId) =>
      dispatch(getItemsByShop(shopId)).unwrap(),
  
    deleteItem: ({ shopId, itemId }) =>
      dispatch(deleteItem({ shopId, itemId })).unwrap(),
  };
};

export default useItems;

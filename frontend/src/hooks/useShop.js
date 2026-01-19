import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getMyShop,
  createShop as createShopThunk,
  editShop as editShopThunk,
} from "../redux/slices/shopSlice";

const useShop = ({ autoFetch = true } = {}) => {
  const dispatch = useDispatch();
  const shopState = useSelector((state) => state.shop);

  useEffect(() => {
    if (autoFetch && !shopState.shop && !shopState.hasFetched && !shopState.loading) {
      dispatch(getMyShop());
    }
  }, [dispatch, autoFetch,
  shopState.shop,
  shopState.loading,shopState.hasFetched]);

  return {
    ...shopState,

    // ✅ IMPORTANT: unwrap
    createShop: (data) =>
      dispatch(createShopThunk(data)).unwrap(),

    editShop: (payload) =>
      dispatch(editShopThunk(payload)).unwrap(),

    refetchShop: () => dispatch(getMyShop()),
  };
};

export default useShop;

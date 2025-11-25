import React, { useState } from 'react';
import { FaTimes, FaTrash } from 'react-icons/fa';
import { useDispatch, useSelector } from "react-redux";
import { updateQuantity, removeFromBag } from "../Redux/bagSlice"

const RightPopup = ({ product, onClose }) => {
    const dispatch = useDispatch();
    const handleRemove = (id) => {
        dispatch(removeFromBag(id));
    };

    const handleQtyChange = (e) => {
        dispatch(updateQuantity({ id: product.id, quantity: parseInt(e.target.value) }));
    };
    const bagItems = useSelector((state) => state.bag.items);

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div
                className="absolute inset-0 bg-black opacity-40"
                onClick={onClose}
            ></div>

            <div className="relative w-full sm:w-[800px] h-full bg-white shadow-lg px-4 py-6">
                <div className="relative mb-6">
                    <h2 className="text-lg font-normal font-[Maax] text-[#3a0e7b] text-center">BAG</h2>
                    <FaTimes
                        onClick={onClose}
                        className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer text-xl text-[#3a0e7b]"
                    />
                </div>

                <div className="overflow-y-auto pb-24 h-[calc(100%-100px)]">
                    {bagItems.length === 0 ? (
                        <div className="text-center text-[#3a0e7b] font-medium mt-10">
                            There are no toys in your basket.
                        </div>
                    ) : (
                        bagItems.map((product) => (
                            <div key={product.id} className="flex items-start gap-4 mb-4">
                                <img
                                    src={product.assets?.[0]?.url || "https://via.placeholder.com/150"}
                                    alt={product.name}
                                    className="w-20 h-20 object-contain"
                                />
                                <div className="flex-1">
                                    <p className="font-semibold text-[#3a0e7b]">{product.name}</p>
                                    <p className="text-sm text-[#3a0e7b] flex items-center gap-1">
                                        <span className="w-4 h-4 rounded-full bg-[#3a0e7b] text-white flex items-center justify-center text-[10px]">W</span>
                                        {product.tokens} Tokens
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <select
                                        className="border border-[#ccc] text-sm px-2 py-1 text-[#3a0e7b]"
                                        value={product.quantity}
                                        onChange={(e) => handleQtyChange(e, product.id)}
                                    >
                                        <option value={product.quantity} hidden>
                                            Qty: {product.quantity}
                                        </option>
                                        {[...Array(20)].map((_, i) => (
                                            <option key={i} value={i + 1}>
                                                {i + 1}
                                            </option>
                                        ))}
                                    </select>

                                    <FaTrash
                                        onClick={() => handleRemove(product.id)}
                                        className="text-[#3a0e7b] cursor-pointer"
                                    />
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {bagItems.length > 0 && (
                    <div className="absolute bottom-0 left-0 w-full  bg-white border-t border-gray-200">
                        <button className="w-full bg-[#fff24f] text-[#3a0e7b] py-3 text-base font-normal cursor-pointer transition font-[Maax-Mono]">
                            SUBSCRIBE NOW
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
}
export default RightPopup;
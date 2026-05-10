import React from 'react';

const ProductCard3 = ({ product }) => {
  return (
    <div className="flex flex-col group cursor-pointer">
      {/* 1. حاوية الصورة: هنا نتحكم في الحجم */}
      <div className="relative w-full h-[400px] overflow-hidden bg-[#f6f6f6] mb-3">
        <img
          src={product.image}
          alt={product.name}
          // w-full و h-full تجعل الصورة تملأ الحاوية
          // object-contain تحافظ على أبعاد الصورة الأصلية دون قص (مناسب لغوتشي)
          // أو استخدم object-cover إذا أردت أن تمتلئ المساحة بالكامل
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      
      {/* 2. تفاصيل المنتج */}
      <div className="flex flex-col space-y-1 px-1">
        <h3 className="text-[12px] uppercase tracking-tight text-gray-800 font-medium">
          {product.name}
        </h3>
        <p className="text-[12px] font-bold text-black">
          R {product.price}
        </p>
      </div>
    </div>
  );
};

export default ProductCard3;
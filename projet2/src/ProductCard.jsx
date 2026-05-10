import React from 'react';

const ProductCard = ({ image, name, price }) => {
  return (
    <div className="flex flex-col items-center bg-white p-4 group border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
      
      {/* حاوية الصورة: حددنا الطول بـ h-48 أو h-64 لتصغير المساحة */}
      <div className="w-full h-48 md:h-64 overflow-hidden rounded-md bg-[#f7f7f7] flex items-center justify-center p-4">
        <img 
          src={image} 
          alt={name} 
          // object-contain تضمن أن تظهر الصورة كاملة داخل الإطار الصغير دون أن تُقص
          className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105" 
        />
      </div>

      {/* تفاصيل المنتج */}
      <div className="mt-4 text-center w-full">
        {/* جعلنا الخط أكبر قليلاً ليناسب الحجم الجديد */}
        <h3 className="text-xs tracking-wider uppercase mb-1 font-medium text-gray-800 truncate">
          {name}
        </h3>
        <span className="text-sm font-bold text-black">{price} TND</span>
        
        {/* زر اختياري لإكمال الشكل */}
        
      </div>
    </div>
  );
};

export default ProductCard;
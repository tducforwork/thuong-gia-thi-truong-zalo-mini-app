import React from "react";

const FeatureStrip: React.FC = () => {
  return (
    <section className="feature-strip">
      <div className="container-xxl px-4">
        <div className="feature-strip__inner bg-white rounded-xl shadow-sm p-4 md:p-6 lg:p-8 flex flex-col justify-start items-start md:items-center gap-6">
          <div className="feature-item flex items-center gap-4 w-full">
            <img
              src="/src/static/tgtt/delivery-truck.png"
              alt="delivery truck"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="flex flex-col whitespace-normal">
              <strong className="text-[15px] font-bold text-gray-900 leading-tight">
                Free Shipping
              </strong>
              <span className="text-[13px] text-gray-500 mt-1">
                Free shipping on all your order
              </span>
            </div>
          </div>

          <div className="w-[300px] mx-auto h-px bg-gray-200"></div>

          <div className="feature-item flex items-center gap-4 w-full">
            <img
              src="/src/static/tgtt/headphones.png"
              alt="headphones"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="flex flex-col whitespace-normal">
              <strong className="text-[15px] font-bold text-gray-900 leading-tight">
                Customer Support 24/7
              </strong>
              <span className="text-[13px] text-gray-500 mt-1">
                Instant access to Support
              </span>
            </div>
          </div>

          <div className="w-[300px] mx-auto h-px bg-gray-200"></div>

          <div className="feature-item flex items-center gap-4 w-full">
            <img
              src="/src/static/tgtt/shopping-bag.png"
              alt="shopping bag"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="flex flex-col whitespace-normal">
              <strong className="text-[15px] font-bold text-gray-900 leading-tight">
                100% Secure Payment
              </strong>
              <span className="text-[13px] text-gray-500 mt-1">
                We ensure your money is save
              </span>
            </div>
          </div>

          <div className="w-[300px] mx-auto h-px bg-gray-200"></div>

          <div className="feature-item flex items-center gap-4 w-full">
            <img
              src="/src/static/tgtt/package.png"
              alt="package"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="flex flex-col whitespace-normal">
              <strong className="text-[15px] font-bold text-gray-900 leading-tight">
                Money-Back Guarantee
              </strong>
              <span className="text-[13px] text-gray-500 mt-1">
                30 Days Money-Back Guarantee
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureStrip;

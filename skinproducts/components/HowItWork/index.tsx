import { Icon } from '@iconify/react';

const HowItWork = () => {
  const steps = [
    {
      icon: 'hugeicons:cursor-pointer-01',
      title: 'Browsing & Choosing',
      description: 'This is where customers visit your online store, browse your products.',
    },
    {
      icon: 'hugeicons:shopping-basket-02',
      title: 'Checkout & Payment',
      description: 'Once they have picked their items, customers proceed to checkout.',
    },
    {
      icon: 'hugeicons:task-done-01',
      title: 'Order Fulfillment',
      description: 'After the order is placed, it\'s sent to your fulfillment team.',
    },
    {
      icon: 'hugeicons:delivery-box-01',
      title: 'Delivery to Customer',
      description: 'The packed order is then sent off with a shipping carrier',
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2">
            How it Work processing
          </h2>
          <p className="text-gray-600 text-sm">Work Processing</p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-lg p-6 ${
                index === 2 ? 'border border-orange-400' : 'border border-gray-200'
              }`}
            >
              {/* Number Badge - Top Right */}
              <div className="absolute top-0 right-3 w-6 h-12 bg-[#FF9700] text-white rounded-b-full flex items-center justify-center text-sm font-semibold shadow-md">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="mb-4">
                <Icon icon={step.icon} className="w-16 h-16 text-[#FF9700]" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWork;

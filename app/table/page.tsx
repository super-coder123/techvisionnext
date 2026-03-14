"use client";
import { Edit, Trash } from "lucide-react";

type PricingItem = {
  id: number;
  fullSoftwarePrice: number;
  roleBasedPrice: number;
  moduleBasedPrice: number;
  subModuleBasedPrice: number;
  currency: "USD" | "INR";
  billingCycle: "monthly" | "yearly";
};

export default function PricingTablePage() {

  const data: PricingItem[] = [
    {
      id: 1,
      fullSoftwarePrice: 999,
      roleBasedPrice: 199,
      moduleBasedPrice: 99,
      subModuleBasedPrice: 49,
      currency: "USD",
      billingCycle: "monthly",
    },
    {
      id: 2,
      fullSoftwarePrice: 49999,
      roleBasedPrice: 9999,
      moduleBasedPrice: 4999,
      subModuleBasedPrice: 1999,
      currency: "INR",
      billingCycle: "yearly",
    },
    {
      id: 3,
      fullSoftwarePrice: 1499,
      roleBasedPrice: 299,
      moduleBasedPrice: 149,
      subModuleBasedPrice: 79,
      currency: "USD",
      billingCycle: "monthly",
    },
    {
      id: 4,
      fullSoftwarePrice: 79999,
      roleBasedPrice: 14999,
      moduleBasedPrice: 7999,
      subModuleBasedPrice: 3999,
      currency: "INR",
      billingCycle: "yearly",
    },
  ];

  const onEdit = (item: PricingItem) => {
    alert("Edit " + item.id);
  };

  const onDelete = (id: number) => {
    alert("Delete " + id);
  };

  return (
    <div className="min-h-screen text-gray-900 bg-gray-100 p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-xl md:text-2xl font-semibold mb-6">
          Pricing Table
        </h1>

        <div className="bg-white shadow-md rounded-lg overflow-x-auto">

          <table className="w-full min-w-[800px] text-sm">

            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3 text-left whitespace-nowrap">Full Software</th>
                <th className="p-3 text-left whitespace-nowrap">Per Role</th>
                <th className="p-3 text-left whitespace-nowrap">Per Module</th>
                <th className="p-3 text-left whitespace-nowrap">Per Sub Module</th>
                <th className="p-3 text-left whitespace-nowrap">Currency</th>
                <th className="p-3 text-left whitespace-nowrap">Billing</th>
                <th className="p-3 text-center whitespace-nowrap">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">

              {data.map((item: PricingItem) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition"
                >

                  <td className="p-3 whitespace-nowrap font-semibold text-green-700">
                    {item.currency === "USD" ? "$" : "₹"} {item.fullSoftwarePrice}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {item.currency === "USD" ? "$" : "₹"} {item.roleBasedPrice}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {item.currency === "USD" ? "$" : "₹"} {item.moduleBasedPrice}
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {item.currency === "USD" ? "$" : "₹"} {item.subModuleBasedPrice}
                  </td>

                  <td className="p-3 whitespace-nowrap">{item.currency}</td>

                  <td className="p-3 whitespace-nowrap capitalize">
                    {item.billingCycle}
                  </td>

                  <td className="p-3 text-center whitespace-nowrap">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => onEdit(item)}
                        className="p-2 rounded-md bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                      >
                        <Edit size={16} />
                      </button>

                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-2 rounded-md bg-red-100 text-red-600 hover:bg-red-200 transition"
                      >
                        <Trash size={16} />
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
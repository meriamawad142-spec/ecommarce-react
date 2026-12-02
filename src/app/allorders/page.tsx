import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { FaBoxOpen, FaShoppingBag } from "react-icons/fa";
import { authOptions } from "@/next-auth/authOptions";
import { getUserOrders } from "@/api/services/routemisr.service";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const userId = (session.user as { id?: string }).id;
  const orders = userId ? await getUserOrders(userId) : [];

  // ===== Empty state =====
  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center px-4 py-12 text-center">
        <span className="mb-8 flex h-36 w-36 items-center justify-center rounded-3xl bg-gray-100 text-6xl text-gray-400">
          <FaBoxOpen />
        </span>

        <h1 className="text-3xl font-bold text-slate-900">No orders yet</h1>

        <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-500">
          When you place orders, they&apos;ll appear here so you can track them.
        </p>

        <Link
          href="/products"
          className="mt-10 inline-flex items-center gap-3 rounded-xl bg-green-600 px-10 py-5 text-lg font-semibold text-white shadow-lg shadow-green-600/30 transition hover:bg-green-700"
        >
          <FaShoppingBag />
          Start Shopping
        </Link>
      </div>
    );
  }

  // ===== Orders list =====
  return (
    <div className="container mx-auto my-8 px-4">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">My Orders</h1>

      <div className="flex flex-col gap-6">
        {orders.map((order: any) => (
          <div
            key={order._id}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <p className="text-sm text-gray-500">Order #{order.id}</p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    order.isPaid
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.isPaid ? "Paid" : "Unpaid"}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    order.isDelivered
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {order.isDelivered ? "Delivered" : "In Progress"}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {order.cartItems.map((item: any) => (
                <div key={item._id} className="flex items-center gap-4">
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-lg bg-gray-50 object-contain"
                  />
                  <div className="flex-1">
                    <p className="line-clamp-1 font-medium text-slate-800">
                      {item.product.title}
                    </p>
                    <p className="text-sm text-gray-500">Qty: {item.count}</p>
                  </div>
                  <p className="font-semibold text-green-600">
                    {item.price} EGP
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 text-sm">
              <span className="text-gray-500">
                Payment: {order.paymentMethodType === "card" ? "Card" : "Cash"}
              </span>
              <span className="text-lg font-bold text-slate-900">
                Total: {order.totalOrderPrice} EGP
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
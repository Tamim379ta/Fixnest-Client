"use client";
import { useParams } from "next/navigation";
import Bookings from "@/components/Bookings";
import MyServices from "@/components/MyServices";
import Users from "@/components/Users";
import Payments from "@/components/Payments";

const pages = {
  "customer/bookings": Bookings,
  "provider/bookings": Bookings,
  "provider/services": MyServices,
  "admin/users": Users,
  "admin/payments": Payments,
};

export default function TabPage() {
  const { role, tab } = useParams();
  const Page = pages[`${role}/${tab}`];
  return Page ? <Page /> : <p>Page not found.</p>;
}
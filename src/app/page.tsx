"use client";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Skeleton } from "@/components/ui/skeleton";
import supabase from "@/lib/db";
import { formatDateTime } from "@/lib/utils";
import { Category } from "@/types/category";
import { useEffect, useState } from "react";
import { categoryCol } from "./categoryCol";

const Home = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("categories").select("*");
    if (error) console.error("Error fetching categories:", error);
    else setCategories(data as Category[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto py-12 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2 text-center drop-shadow">Welcome to the Personal Finance App</h1>
        <p className="text-lg text-gray-600 mb-1 text-center">Manage your finances effectively with our tools.</p>
        <p className="text-md text-gray-500 mb-6 text-center">Get started by creating an account or logging in.</p>
        <div className="flex gap-4 mb-8">
          <a href="/login">
            <Button variant="outline" className="px-6 py-2 font-semibold">
              Login
            </Button>
          </a>
          <a href="/register">
            <Button className="px-6 py-2 font-semibold">Register</Button>
          </a>
        </div>
        <h2 className="text-2xl font-bold text-gray-700 mb-4 mt-8">Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-2">
          {loading
            ? Array.from({ length: 3 }).map((_, idx) => <Skeleton key={idx} className="h-[200px] w-full rounded-xl" />)
            : categories.map((item: Category) => (
                <Card key={item.id} className="w-full shadow-lg hover:shadow-xl transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold">{item.name}</CardTitle>
                    <CardDescription className="text-sm text-gray-500">{item.type}</CardDescription>
                    <CardAction>
                      <Button size="sm" variant="secondary">
                        Detail
                      </Button>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae ex sapiente aperiam id magnam.</p>
                  </CardContent>
                  <CardFooter>
                    <p className="text-xs text-gray-400">{formatDateTime(item.created_at)}</p>
                  </CardFooter>
                </Card>
              ))}
        </div>
        <div className="w-full py-6 px-2">
          <DataTable columns={categoryCol} data={categories} isLoading={!categories} />
        </div>
      </div>
    </div>
  );
};

export default Home;

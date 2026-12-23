"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AddPostForm from "../components/add-post-form";
import { Button } from "@/components/ui/button";

export default function Page() {
  const router = useRouter();

  return (
    <div className="mx-auto my-4 w-[calc(100%-2rem)] max-w-4xl rounded-xl border border-border bg-card p-4 text-card-foreground shadow-sm sm:my-6 sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <Button variant="outline" className="rounded-lg" onClick={()=> router.back()}>
          <ArrowLeft className="h-4 w-4" /> Posts
        </Button>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Nouvel article</h1>
      </div>
      <AddPostForm/>
    </div>
  );
}

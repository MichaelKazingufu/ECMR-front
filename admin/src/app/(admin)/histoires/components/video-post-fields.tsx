import { UseFormReturn } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input";
import { FormValues } from "./add-post-form"; // or

interface Props {
  form: UseFormReturn<FormValues>
  error: string
}

export function VideoPostFields({ form, error }: Props) {
  return (
      <FormField
        control={form.control}
        name="coverImage"
        render={({ field : { onChange, onBlur, name, ref }}) => (
          <FormItem>
            <FormLabel className="font-medium text-foreground">image de couverture *</FormLabel>
            <FormControl>
              <Input 
                type="file"
                ref={ref}
                name={name}
                accept="image/*"
                onBlur={onBlur}
                onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    // setCoverImage(file);
                    onChange(file);
                }}
                />
            </FormControl>
            {error && (
                <span className="my-2 text-xs text-destructive">
                {error}
                </span>
            )}
            <FormMessage />
          </FormItem>
        )}
      />
  );
}
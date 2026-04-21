import React from "react";
import { cn } from "./Button";

export function Table({ className, ...props }) {
  return (
    <div className="w-full overflow-auto rounded-md border border-gray-200 dark:border-slate-800">
      <table className={cn("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  );
}

export function TableHeader({ className, ...props }) {
  return <thead className={cn("[&_tr]:border-b dark:[&_tr]:border-slate-800 bg-gray-50 dark:bg-slate-900/50", className)} {...props} />;
}

export function TableBody({ className, ...props }) {
  return <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

export function TableRow({ className, ...props }) {
  return (
    <tr
      className={cn(
        "border-b border-gray-200 dark:border-slate-800 transition-colors hover:bg-gray-50/50 dark:hover:bg-slate-800/50",
        className
      )}
      {...props}
    />
  );
}

export function TableHead({ className, ...props }) {
  return (
    <th
      className={cn(
        "h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-slate-400 font-semibold",
        className
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }) {
  return (
    <td
      className={cn("p-4 align-middle", className)}
      {...props}
    />
  );
}

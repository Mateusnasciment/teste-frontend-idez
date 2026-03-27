import { Skeleton } from "../skeleton";
import { Meta } from "@ladle/react";

export default {
  title: "UI / Skeleton",
  description: "Componente de placeholder para carregamento de conteúdo.",
} as Meta;

export const Default = () => {
  return (
    <div className="p-4">
      <Skeleton className="h-4 w-[250px]" />
    </div>
  );
};

export const Text = () => {
  return (
    <div className="flex flex-col gap-3 p-4 max-w-sm">
      <Skeleton className="h-4 w-[200px]" />
      <Skeleton className="h-4 w-[180px]" />
      <Skeleton className="h-4 w-[220px]" />
    </div>
  );
};

export const Card = () => {
  return (
    <div className="p-4">
      <div className="rounded-lg border p-4 max-w-sm">
        <div className="flex items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-3 w-[100px]" />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-[90%]" />
          <Skeleton className="h-3 w-[80%]" />
        </div>
      </div>
    </div>
  );
};

export const Avatar = () => {
  return (
    <div className="p-4">
      <div className="flex items-center gap-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-3 w-[100px]" />
        </div>
      </div>
    </div>
  );
};

export const Thumbnail = () => {
  return (
    <div className="p-4">
      <div className="rounded-lg border overflow-hidden max-w-sm">
        <Skeleton className="h-48 w-full" />
        <div className="p-4 space-y-2">
          <Skeleton className="h-5 w-[200px]" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[80%]" />
        </div>
      </div>
    </div>
  );
};

export const List = () => {
  return (
    <div className="p-4">
      <div className="space-y-4 max-w-md">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-10 w-10 rounded" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-[70%]" />
              <Skeleton className="h-3 w-[50%]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Grid = () => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 9 }, (_, i) => (
          <Skeleton key={i} className="h-24 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
};

export const Table = () => {
  return (
    <div className="p-4">
      <div className="rounded-lg border">
        <div className="p-4 space-y-4">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="h-4 w-[100px]" />
              <Skeleton className="h-4 w-[150px]" />
              <Skeleton className="h-4 w-[80px]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Chart = () => {
  return (
    <div className="p-4">
      <div className="rounded-lg border p-4">
        <div className="flex justify-between items-center mb-4">
          <Skeleton className="h-6 w-[150px]" />
          <Skeleton className="h-8 w-[100px]" />
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
};

export const Dashboard = () => {
  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-10 w-[120px]" />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="rounded-lg border p-4 space-y-2">
            <Skeleton className="h-4 w-[100px]" />
            <Skeleton className="h-8 w-[150px]" />
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-lg border p-4">
        <Skeleton className="h-6 w-[150px] mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>

      {/* Table */}
      <div className="rounded-lg border p-4 space-y-3">
        <Skeleton className="h-6 w-[150px]" />
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="flex gap-4">
            <Skeleton className="h-4 w-[100px]" />
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-4 w-[80px]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const Sizes = () => {
  return (
    <div className="flex flex-wrap items-end gap-4 p-4">
      <Skeleton className="h-2 w-24" />
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-6 w-24" />
      <Skeleton className="h-8 w-24" />
      <Skeleton className="h-10 w-24" />
      <Skeleton className="h-12 w-24" />
    </div>
  );
};

export const Shapes = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <Skeleton className="h-12 w-12 rounded" />
      <Skeleton className="h-12 w-12 rounded-md" />
      <Skeleton className="h-12 w-12 rounded-lg" />
      <Skeleton className="h-12 w-12 rounded-xl" />
      <Skeleton className="h-12 w-12 rounded-full" />
      <Skeleton className="h-12 w-12" />
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="p-4">
      <div className="rounded-lg border p-6 max-w-md">
        <div className="flex items-center gap-4 mb-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-3 w-[100px]" />
          </div>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-[80%]" />
        </div>
      </div>
    </div>
  );
};

import { MainLayout } from "@/components/main-layout";
import { ListingsPageLazyWrapper } from "@/components/lazy-loading-wrapper";
import { ListingsHeader } from "@/components/sections/listings-header";
import { ListingsWithFilters } from "@/components/listings-with-filters";

export default function ListingsPage() {
  return (
    <MainLayout>
      <ListingsPageLazyWrapper>
        <div className="pt-24 px-4">
          <div className="max-w-7xl mx-auto">
            <ListingsHeader />
            <ListingsWithFilters />
          </div>
        </div>
      </ListingsPageLazyWrapper>
    </MainLayout>
  );
}

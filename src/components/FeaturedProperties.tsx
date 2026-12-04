import { useState, useRef, useEffect } from "react";
import PropertyCard from "./PropertyCard";
import { useProperties } from "@/hooks/useProperties";
import { Button } from "./ui/button";
import { MapPin, Search } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { count, quickDates, quickRows, slugOf } from "@/data/foreignerProjects";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const FeaturedProperties = () => {
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  // 8 Nov 2026: 9 cards were ~5,300 px on a phone (about 6 screens). Show 3, the rest on tap.
  const [showAll, setShowAll] = useState(false);
  // 4 Dec 2026: the listing cards carry Nov-2025 prices, and an AI answer told a buyer "they may be a year old".
  // The section now opens with the dated project prices; the older cards open on tap or from the hero search.
  const [showListings, setShowListings] = useState(false);
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>("all");
  const [tempLocation, setTempLocation] = useState<string>("all");
  const listingsRef = useRef<HTMLDivElement>(null);
  
  const { data, isLoading, error } = useProperties({
    page: 1,
    pageSize: 9,
    location: selectedLocation,
    propertyType: selectedPropertyType,
  });

  // Listen for hero filter events
  useEffect(() => {
    const handleHeroFilter = (event: CustomEvent) => {
      const { location, propertyType } = event.detail;
      setShowListings(true);
      // The results sit under the project prices, so go to them, not to the section top.
      setTimeout(() => listingsRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      }), 50);
      if (location) {
        setSelectedLocation(location);
        setTempLocation(location);
      }
      if (propertyType) {
        setSelectedPropertyType(propertyType);
      }
    };

    const handleFilterReset = () => {
      setSelectedLocation("all");
      setSelectedPropertyType("all");
      setTempLocation("all");
    };

    window.addEventListener("hero-filter-search", handleHeroFilter as EventListener);
    window.addEventListener("hero-filter-reset", handleFilterReset);
    
    return () => {
      window.removeEventListener("hero-filter-search", handleHeroFilter as EventListener);
      window.removeEventListener("hero-filter-reset", handleFilterReset);
    };
  }, []);

  const handleSearch = () => {
    setSelectedLocation(tempLocation);
    if (listingsRef.current) {
      listingsRef.current.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section id="properties" className="py-20 bg-luxury-dark">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Projects you can buy, with prices
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-6">
            You pay me nothing. The developer pays my commission. Ask me for today's price before you decide.
          </p>

          {quickRows.length > 0 && (
            <div className="max-w-2xl">
              <ul className="border-t border-gold/30">
                {quickRows.map((r) => (
                  <li key={r.name} className="border-b border-gold/30">
                    <a
                      href={`/property-for-sale-in-oman-for-foreigners#${slugOf(r.name)}`}
                      className="flex items-center justify-between gap-3 min-h-[60px] py-2 hover:text-gold transition-colors"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold text-foreground leading-snug">{r.unit}, {r.areaName}</span>
                        <span className="block truncate text-sm text-muted-foreground leading-snug">{r.name}</span>
                      </span>
                      <span className="shrink-0 text-right whitespace-nowrap">
                        <span className="block font-bold text-gold leading-snug tabular-nums">
                          From OMR {r.amount}
                          {r.vat && <span className="text-sm font-normal text-muted-foreground"> {r.vat}</span>}
                        </span>
                        <span className="block text-sm text-muted-foreground leading-snug tabular-nums">{r.dollars}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground mt-3">Prices checked {quickDates}.</p>
              <p className="mt-4 flex flex-col items-start sm:flex-row sm:gap-8">
                <a href="/property-for-sale-in-oman-for-foreigners" className="inline-flex min-h-11 items-center text-gold underline underline-offset-2 hover:text-gold-light font-medium">
                  See all {count} projects foreigners can buy
                </a>
                <a href="/oman-off-plan-payment-plans" className="inline-flex min-h-11 items-center text-gold underline underline-offset-2 hover:text-gold-light font-medium">
                  Off-plan payment plans in rials
                </a>
              </p>
            </div>
          )}

          {!showListings && (
            <Button
              variant="outline"
              onClick={() => setShowListings(true)}
              className="mt-6 h-11 border-border bg-transparent text-foreground hover:bg-foreground/10 hover:text-foreground"
            >
              Show older listings
            </Button>
          )}

          {showListings && (
          <div ref={listingsRef} className="mt-12 scroll-mt-24">
          <h3 className="text-2xl font-bold text-foreground mb-4">Older listings</h3>
          {/* Location Filter */}
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="h-5 w-5 text-gold flex-shrink-0" />
            <Select value={tempLocation} onValueChange={setTempLocation}>
              <SelectTrigger aria-label="Filter by location" className="h-11 min-w-0 flex-1 sm:flex-none sm:w-[280px] border-gold/30 focus:border-gold">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Muscat">Muscat</SelectItem>
                <SelectItem value="Salalah">Salalah</SelectItem>
                <SelectItem value="Sohar">Sohar</SelectItem>
                <SelectItem value="Nizwa">Nizwa</SelectItem>
                <SelectItem value="Sur">Sur</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              onClick={handleSearch}
              variant="outline"
              className="h-11 border-border bg-transparent text-foreground hover:bg-foreground/10 hover:text-foreground"
            >
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>

          {data && (
            <p className="text-muted-foreground text-sm mt-2">
              Showing {showAll ? Math.min(9, data.totalCount) : Math.min(3, data.totalCount)} of {data.totalCount} properties
              {selectedLocation !== "all" && ` in ${selectedLocation}`}
            </p>
          )}
          </div>
          )}
        </div>

        {showListings && (
        <>
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(9)].map((_, index) => (
              <div key={index} className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center text-destructive">
            <p>Failed to load properties. Please try again later.</p>
          </div>
        )}

        {data && data.properties.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(showAll ? data.properties : data.properties.slice(0, 3)).map((property) => (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  image={property.image_url}
                  title={property.title}
                  location={property.location}
                  price={property.price}
                  beds={property.beds}
                  baths={property.baths}
                  sqft={property.sqft}
                  type={property.property_type}
                  description={property.description || undefined}
                  features={property.features || undefined}
                  yearBuilt={property.year_built || undefined}
                  status={property.status || undefined}
                  updatedAt={property.updated_at}
                />
              ))}
            </div>
            {!showAll && data.properties.length > 3 && (
              <div className="mt-8 text-center">
                <Button
                  variant="outline"
                  onClick={() => setShowAll(true)}
                  className="h-11 border-border bg-transparent text-foreground hover:bg-foreground/10 hover:text-foreground"
                >
                  Show {data.properties.length - 3} more properties
                </Button>
              </div>
            )}
          </>
        )}

        {data && data.properties.length === 0 && (
          <div className="text-center text-muted-foreground">
            <p>No properties found.</p>
          </div>
        )}
        </>
        )}
      </div>
    </section>
  );
};

export default FeaturedProperties;

import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { bookApi } from "../../services/bookApi.js";
import { categoryApi } from "../../services/categoryApi.js";
import { BookCard } from "../../components/books/BookCard.jsx";
import {
  Search,
  Filter,
  RefreshCw,
  SlidersHorizontal,
  BookOpen,
} from "lucide-react";

export const BooksPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialCat = searchParams.get("category") || "";

  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [sort, setSort] = useState("rating-desc");
  const [maxPrice, setMaxPrice] = useState("2000");

  useEffect(() => {
    categoryApi.getCategories().then((res) => {
      if (res.success) setCategories(res.data);
    });
  }, []);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const [sortField, sortOrder] = sort.split("-");
        const params = {
          search,
          category: selectedCategory,
          sort: sortField,
          order: sortOrder,
          maxPrice,
        };
        const res = await bookApi.getBooks(params);
        if (res.success && res.data) {
          setBooks(res.data.books);
        }
      } catch (err) {
        console.error("Failed to load books:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [search, selectedCategory, sort, maxPrice]);

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setSearchParams((prev) => {
      if (catId) prev.set("category", catId);
      else prev.delete("category");
      return prev;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 text-white p-8 sm:p-12 shadow-md">
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-amber-500/30">
            Curated Library Collection
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Discover Stories That Inspire
          </h1>
          <p className="text-slate-300 text-sm sm:text-base font-medium">
            Explore thousands of bestsellers, technical guidebooks, fiction, and
            rare classics.
          </p>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => handleCategorySelect("")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            !selectedCategory
              ? "bg-[#b8380e] text-white shadow-xs"
              : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          All Categories
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => handleCategorySelect(c.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === c.id
                ? "bg-[#b8380e] text-white shadow-xs"
                : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Controls Header */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search catalog by title, author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-[#b8380e]"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 w-full sm:w-auto">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
              Sort:
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none"
            >
              <option value="rating-desc">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title-asc">Title: A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <RefreshCw className="w-8 h-8 text-[#b8380e] animate-spin mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-500">
            Fetching book catalog...
          </p>
        </div>
      ) : books.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-3xl border border-slate-200/80 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No books found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search filter, price slider, or select a
            different category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchMissingPersons } from "../redux/actions/missingPersonActions";
import PersonCard from "./PersonCard";

function FindMissing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [disasterFilter, setDisasterFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const dispatch = useDispatch();
  const { missingPersons, isLoading, error } = useSelector(
    (state) => state.missingPersons
  );

  useEffect(() => {
    dispatch(fetchMissingPersons());
  }, [dispatch]);

  const filteredPersons = missingPersons.filter((person) => {
    const matchesSearch =
      searchTerm === "" ||
      person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      person.lastLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (person.description &&
        person.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesDisaster =
      disasterFilter === "all" || person.disasterType === disasterFilter;
    const matchesStatus =
      statusFilter === "all" || person.status === statusFilter;

    return matchesSearch && matchesDisaster && matchesStatus;
  });

  const renderPersonsList = () => {
    if (isLoading) {
      return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array(8)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                className="bg-white overflow-hidden shadow rounded-lg border border-neutral-200"
              >
                <div className="h-48 w-full bg-gray-200 animate-pulse" />
                <div className="p-4">
                  <div className="h-6 w-3/4 mb-2 bg-gray-200 animate-pulse" />
                  <div className="h-4 w-full mb-4 bg-gray-200 animate-pulse" />
                  <div className="flex justify-between items-center">
                    <div className="h-5 w-16 bg-gray-200 animate-pulse" />
                    <div className="h-5 w-24 bg-gray-200 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <i className="fas fa-exclamation-triangle text-red-500 text-4xl mb-4"></i>
          <h3 className="text-lg font-medium text-neutral-900">
            Error Loading Data
          </h3>
          <p className="mt-2 text-neutral-500">
            Failed to fetch missing persons. Please try again later.
          </p>
        </div>
      );
    }

    if (!filteredPersons || filteredPersons.length === 0) {
      return (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <i className="fas fa-search text-neutral-400 text-4xl mb-4"></i>
          <h3 className="text-lg font-medium text-neutral-900">
            No Results Found
          </h3>
          <p className="mt-2 text-neutral-500">
            No missing persons match your search criteria. Try adjusting your
            filters or search term.
          </p>
        </div>
      );
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredPersons.map((person) => (
          <PersonCard key={person.id} person={person} />
        ))}
      </div>
    );
  };

  return (
    <div className="py-10 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-neutral-900">
            Find Missing Persons
          </h1>
          <p className="mt-4 text-xl text-neutral-600 max-w-3xl mx-auto">
            Search through reported missing persons during disasters. Use
            filters to narrow down your search.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="search"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Search
              </label>
              <input
                id="search"
                type="text"
                placeholder="Search by name, location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border p-2 rounded w-full"
              />
            </div>

            <div>
              <label
                htmlFor="disaster"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Disaster Type
              </label>
              <select
                id="disaster"
                value={disasterFilter}
                onChange={(e) => setDisasterFilter(e.target.value)}
                className="border p-2 rounded w-full"
              >
                <option value="all">All disasters</option>
                <option value="Hurricane">Hurricane</option>
                <option value="Flood">Flood</option>
                <option value="Earthquake">Earthquake</option>
                <option value="Wildfire">Wildfire</option>
                <option value="Tornado">Tornado</option>
                <option value="Tsunami">Tsunami</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Status
              </label>
              <select
                id="status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border p-2 rounded w-full"
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="found">Found / Reunited</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded mr-2"
              onClick={() => {
                setSearchTerm("");
                setDisasterFilter("all");
                setStatusFilter("all");
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>

        {renderPersonsList()}
      </div>
    </div>
  );
}

export default FindMissing;

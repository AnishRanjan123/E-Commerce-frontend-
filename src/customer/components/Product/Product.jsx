'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { ChevronDownIcon, FunnelIcon, MinusIcon, PlusIcon, Squares2X2Icon } from '@heroicons/react/20/solid'
import { mens_kurta } from '../../../Data/mens_kurta'
import ProductCard from './ProductCard'
import { filters, singleFilter } from './filterData'
import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material'
import FilterListIcon from '@mui/icons-material/FilterList';
import { useLocation, useNavigate } from 'react-router-dom'

const sortOptions = [
  { name: 'Price: Low to High' },
  { name: 'Price: High to Low' },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Product() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()


const handleFilter=(value , sectionId)=>{
    const serachParams = new URLSearchParams(location.search)
    let filterValue = serachParams.getAll(sectionId)
    if(filterValue.length > 0 && filterValue[0].split(",").includes(value)){
        filterValue = filterValue[0].split(",").filter((item) => item!==value);
         if(filterValue.length === 0){
        serachParams.delete(sectionId)
    }
    }
    else{
        filterValue.push(value)
    }
    if(filterValue.length > 0){
        serachParams.set(sectionId,filterValue.join(","))
       
    }
     const query = serachParams.toString()
        navigate({search:`?${query}`})
   
}


const handleRadioFilterChange=(e , sectionId)=>{
 const serachParams = new URLSearchParams(location.search)
 serachParams.set(sectionId , e.target.value)
  const query = serachParams.toString()
     navigate({search:`?${query}`})
}


  const mobileFilters = (
    <form className="mt-4 border-t border-gray-200">
      {/* Filters Heading */}
      <div className='flex justify-between items-center px-4 py-3'>
        <h1 className="text-lg font-bold text-gray-900">Filters</h1>
        <FilterListIcon />
      </div>
      
      {/* All Filters as Disclosure Panels */}
      {[...filters, ...singleFilter].map((section) => (
        <Disclosure key={section.id} as="div" className="border-t border-gray-200 px-4 py-6">
          {({ open }) => (
            <>
              <h3 className="-mx-2 -my-3 flow-root">
                <DisclosureButton className="group flex w-full items-center justify-between bg-white px-2 py-3 text-gray-400 hover:text-gray-500">
                  <span className="font-medium text-gray-900">{section.name}</span>
                  <span className="ml-6 flex items-center">
                    {open ? (
                      <MinusIcon className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <PlusIcon className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                </DisclosureButton>
              </h3>
              <DisclosurePanel className="pt-6">
                <div className="space-y-6">
                  {section.options.map((option, optionIdx) => (
                    <div key={option.value} className="flex gap-3">
                      <div className="flex h-5 shrink-0 items-center">
                        <div className="group grid size-4 grid-cols-1">
                          <input
                            onChange={()=>handleFilter(option.value, section.id)}
                            defaultValue={option.value}
                            id={`filter-mobile-${section.id}-${optionIdx}`}
                            name={`${section.id}[]`}
                            type="checkbox"
                            className="col-start-1 row-start-1 appearance-none rounded-sm border border-gray-300 bg-white checked:border-indigo-600 checked:bg-indigo-600 indeterminate:border-indigo-600 indeterminate:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                          />
                          <svg
                            fill="none"
                            viewBox="0 0 14 14"
                            className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-gray-950/25"
                          >
                            <path
                              d="M3 8L6 11L11 3.5"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="opacity-0 group-has-checked:opacity-100"
                            />
                            <path
                              d="M3 7H11"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="opacity-0 group-has-indeterminate:opacity-100"
                            />
                          </svg>
                        </div>
                      </div>
                      <label
                        htmlFor={`filter-mobile-${section.id}-${optionIdx}`}
                        className="min-w-0 flex-1 text-gray-500"
                      >
                        {option.label}
                      </label>
                    </div>
                  ))}
                </div>
              </DisclosurePanel>
            </>
          )}
        </Disclosure>
      ))}
    </form>
  )

  return (
    <div className="bg-white">
      {/* Mobile filter dialog */}
      <Dialog open={mobileFiltersOpen} onClose={setMobileFiltersOpen} className="relative z-40 lg:hidden">
        <DialogBackdrop className="fixed inset-0 bg-black/25" />
        <div className="fixed inset-0 z-40 flex">
          <DialogPanel className="relative ml-auto flex size-full max-w-xs flex-col overflow-y-auto bg-white pt-4 pb-6 shadow-xl">
            <div className="flex items-center justify-between px-4">
              <h2 className="text-lg font-medium text-gray-900">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="relative -mr-2 flex size-10 items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="size-6" aria-hidden="true" />
              </button>
            </div>
            {mobileFilters}
          </DialogPanel>
        </div>
      </Dialog>

      <main className="mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-24 pb-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">New Arrivals</h1>
          <div className="flex items-center">
            <Menu as="div" className="relative inline-block text-left">
              <MenuButton className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
                Sort
                <ChevronDownIcon className="-mr-1 ml-1 size-5 text-gray-400 group-hover:text-gray-500" />
              </MenuButton>
              <MenuItems className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black/5">
                <div className="py-1">
                  {sortOptions.map((option) => (
                    <MenuItem key={option.name}>
                      <span className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 cursor-pointer">
                        {option.name}
                      </span>
                    </MenuItem>
                  ))}
                </div>
              </MenuItems>
            </Menu>

            <button type="button" className="-m-2 ml-5 p-2 text-gray-400 hover:text-gray-500 sm:ml-7">
              <Squares2X2Icon className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="-m-2 ml-4 p-2 text-gray-400 hover:text-gray-500 sm:ml-6 lg:hidden"
            >
              <FunnelIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <section aria-labelledby="products-heading" className="pt-6 pb-24">
          <h2 id="products-heading" className="sr-only">Products</h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-5">
            {/* Filters */}
            <form className="hidden lg:block">
              {/* Filters Heading */}
              <div className='flex justify-between items-center'>
                <h1 className="text-lg font-bold text-gray-900 mb-4">Filters</h1>
                <FilterListIcon />
              </div>
              
              {/* All Filters as Disclosure Panels */}
              {[...filters, ...singleFilter].map((section) => (
                <Disclosure key={section.id} as="div" className="border-b border-gray-200 py-6">
                  {({ open }) => (
                    <>
                      <h3 className="-my-3 flow-root">
                        <DisclosureButton className="group flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500">
                          <span className="font-medium text-gray-900">{section.name}</span>
                          <span className="ml-6 flex items-center">
                            {open ? (
                              <MinusIcon className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <PlusIcon className="h-5 w-5" aria-hidden="true" />
                            )}
                          </span>
                        </DisclosureButton>
                      </h3>
                      <DisclosurePanel className="pt-6">
                        {section.id === 'price' || section.id === 'size' ? (
                          <FormControl component="fieldset">
                            <FormLabel sx={{ color: "black" }} component="legend" className="text-sm text-gray-900 mb-2">{section.name}</FormLabel>
                            <RadioGroup
                              name={`radio-${section.id}`}
                              defaultValue={section.options.find(opt => opt.checked)?.value || ''}
                            >
                              {section.options.map((option) => (
                                <FormControlLabel
                                  onChange={(e) => handleRadioFilterChange(e,section.value)}
                                  key={option.value}
                                  value={option.value}
                                  control={<Radio size="small" />}
                                  label={<span className="text-sm text-gray-700">{option.label}</span>}
                                />
                              ))}
                            </RadioGroup>
                          </FormControl>
                        ) : (
                          <div className="space-y-4">
                            {section.options.map((option, optionIdx) => (
                              <div key={option.value} className="flex items-center gap-3">
                                <input
                                  id={`filter-${section.id}-${optionIdx}`}
                                  name={`${section.id}[]`}
                                  type="checkbox"
                                  defaultChecked={option.checked}
                                  className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                <label htmlFor={`filter-${section.id}-${optionIdx}`} className="text-sm text-gray-700">
                                  {option.label}
                                </label>
                              </div>
                            ))}
                          </div>
                        )}
                      </DisclosurePanel>
                    </>
                  )}
                </Disclosure>
              ))}
            </form>
            {/* Product grid */}
            <div className="lg:col-span-4 w-full">
              <div className="flex flex-wrap justify-center bg-white py-5">
                {mens_kurta.map((item, idx) => (
                  <ProductCard key={idx} product={item} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
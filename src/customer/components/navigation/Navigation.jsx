import { Fragment, useEffect, useState } from "react";
import { Dialog, Popover, Tab, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";


import { Avatar, Button, Menu, MenuItem } from "@mui/material";

import { deepPurple } from "@mui/material/colors";
import { navigation } from "./navigation";
import { useNavigate } from "react-router-dom";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Navigation() {
  const [open, setOpen] = useState(false);

 const navigate=useNavigate() 
 
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const openUserMenu = Boolean(anchorEl);
const jwt = localStorage.getItem("jwt")
  

  const handleUserClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseUserMenu = (event) => {
    setAnchorEl(null);
  };

  const handleOpen = () => {
    setOpenAuthModal(true);
  };
  const handleClose = () => {
    setOpenAuthModal(false);
  };

  const handleCategoryClick = (category, section, item, close) => {
    navigate(`/${category.id}/${section.id}/${item.id}`);
    close();
  };



  return (
    <div className="bg-white pb-10">
      {/* Mobile menu */}
       <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-40 lg:hidden" onClose={setOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 z-40 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl">
                <div className="flex px-4 pb-2 pt-5">
                  <button
                    type="button"
                    className="-m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
                    onClick={() => setOpen(false)}
                  >
                    <span className="sr-only">Close menu</span>
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>

                {/* Links */}
                <Tab.Group as="div" className="mt-2">
                  <div className="border-b border-gray-200">
                    <Tab.List className="-mb-px flex space-x-8 px-4">
                      {navigation.categories.map((category) => (
                        <Tab
                          key={category.name}
                          className={({ selected }) =>
                            classNames(
                              selected
                                ? "border-indigo-600 text-indigo-600"
                                : "border-transparent text-gray-900",
                              "flex-1 whitespace-nowrap border-b-2 px-1 py-4 text-base font-medium border-none"
                            )
                          }
                        >
                          {category.name}
                        </Tab>
                      ))}
                    </Tab.List>
                  </div>
                  <Tab.Panels as={Fragment}>
                    {navigation.categories.map((category) => (
                      <Tab.Panel
                        key={category.name}
                        className="space-y-10 px-4 pb-8 pt-10"
                      >
                        <div className="grid grid-cols-2 gap-x-4">
                          {category.featured.map((item) => (
                            <div
                              key={item.name}
                              className="group relative text-sm"
                            >
                              <div className="aspect-h-1 aspect-w-1 overflow-hidden rounded-lg bg-gray-100 group-hover:opacity-75">
                                <img
                                  src={item.imageSrc}
                                  alt={item.imageAlt}
                                  className="object-cover object-center"
                                />
                              </div>
                              <a
                                href={item.href}
                                className="mt-6 block font-medium text-gray-900"
                              >
                                <span
                                  className="absolute inset-0 z-10"
                                  aria-hidden="true"
                                />
                                {item.name}
                              </a>
                              <p aria-hidden="true" className="mt-1">
                                Shop now
                              </p>
                            </div>
                          ))}
                        </div>
                        {category.sections.map((section) => (
                          <div key={section.name}>
                            <p
                              id={`${category.id}-${section.id}-heading-mobile`}
                              className="font-medium text-gray-900"
                            >
                              {section.name}
                            </p>
                            {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
                            <ul
                              role="list"
                              aria-labelledby={`${category.id}-${section.id}-heading-mobile`}
                              className="mt-6 flex flex-col space-y-6"
                            >
                              {section.items.map((item) => (
                                <li key={item.name} className="flow-root">
                                  <p className="-m-2 block p-2 text-gray-500">
                                    {"item.name"}
                                  </p>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </Tab.Panel>
                    ))}
                  </Tab.Panels>
                </Tab.Group>

                <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                  {navigation.pages.map((page) => (
                    <div key={page.name} className="flow-root">
                      <a
                        href={page.href}
                        className="-m-2 block p-2 font-medium text-gray-900"
                      >
                        {page.name}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                  <div className="flow-root">
                    <a
                      href="/"
                      className="-m-2 block p-2 font-medium text-gray-900"
                    >
                      Sign in
                    </a>
                  </div>
                </div>

                <div className="border-t border-gray-200 px-4 py-6">
                  <a href="/" className="-m-2 flex items-center p-2">
                    <img
                      src="https://tailwindui.com/img/flags/flag-canada.svg"
                      alt=""
                      className="block h-auto w-5 flex-shrink-0"
                    />
                    <span className="ml-3 block text-base font-medium text-gray-900">
                      CAD
                    </span>
                    <span className="sr-only">, change currency</span>
                  </a>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      <header className="relative bg-white">
        <p className="flex h-10 items-center justify-center bg-indigo-600 px-4 text-sm font-medium text-white sm:px-6 lg:px-8">
          Get free delivery on orders over $100
        </p>

        <nav aria-label="Top" className="mx-auto">
          <div className="border-b border-gray-200">
            <div className="flex h-16 items-center px-11">
              <button
                type="button"
                className="rounded-md bg-white p-2 text-gray-400 lg:hidden"
                onClick={() => setOpen(true)}
              >
                <span className="sr-only">Open menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>

              {/* Logo */}
              <div className="ml-4 flex lg:ml-0">
       
                  <span className="sr-only">Your Company</span>
                  <img
                    src="data:image/jpeg;base64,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"
                    alt=""
                    className="h-8 w-8 mr-2"
                  />
          
              </div>

              {/* Flyout menus */}
              <Popover.Group className="hidden lg:ml-8 lg:block lg:self-stretch z-10">
                <div className="flex h-full space-x-8">
                  {navigation.categories.map((category) => (
                    <Popover key={category.name} className="flex">
                      {({ open, close }) => (
                        <>
                          <div className="relative flex">
                            <Popover.Button
                              className={classNames(
                                open
                                  ? "border-indigo-600 text-indigo-600"
                                  : "border-transparent text-gray-700 hover:text-gray-800",
                                "relative z-10 -mb-px flex items-center border-b-2 pt-px text-sm font-medium transition-colors duration-200 ease-out"
                              )}
                            >
                              {category.name}
                            </Popover.Button>
                          </div>

                          <Transition
                            as={Fragment}
                            enter="transition ease-out duration-200"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="transition ease-in duration-150"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                          >
                            <Popover.Panel className="absolute inset-x-0 top-full text-sm text-gray-500">
                              {/* Presentational element used to render the bottom shadow, if we put the shadow on the actual panel it pokes out the top, so we use this shorter element to hide the top of the shadow */}
                              <div
                                className="absolute inset-0 top-1/2 bg-white shadow"
                                aria-hidden="true"
                              />

                              <div className="relative bg-white">
                                <div className="mx-auto max-w-7xl px-8">
                                  <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-16">
                                    <div className="col-start-2 grid grid-cols-2 gap-x-8">
                                      {category.featured.map((item) => (
                                        <div
                                          key={item.name}
                                          className="group relative text-base sm:text-sm"
                                        >
                                          <div className="aspect-h-1 aspect-w-1 overflow-hidden rounded-lg bg-gray-100 group-hover:opacity-75">
                                            <img
                                              src={item.imageSrc}
                                              alt={item.imageAlt}
                                              className="object-cover object-center"
                                            />
                                          </div>
                                          <a
                                            href={item.href}
                                            className="mt-6 block font-medium text-gray-900"
                                          >
                                            <span
                                              className="absolute inset-0 z-10"
                                              aria-hidden="true"
                                            />
                                            {item.name}
                                          </a>
                                          <p
                                            aria-hidden="true"
                                            className="mt-1"
                                          >
                                            Shop now
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                    <div className="row-start-1 grid grid-cols-3 gap-x-8 gap-y-10 text-sm">
                                      {category.sections.map((section) => (
                                        <div key={section.name}>
                                          <p
                                            id={`${section.name}-heading`}
                                            className="font-medium text-gray-900"
                                          >
                                            {section.name}
                                          </p>
                                          {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
                                          <ul
                                            role="list"
                                            aria-labelledby={`${section.name}-heading`}
                                            className="mt-6 space-y-6 sm:mt-4 sm:space-y-4"
                                          >
                                            {section.items.map((item) => (
                                              <li
                                                key={item.name}
                                                className="flex"
                                              >
                                                <p
                                                  onClick={() =>
                                                    handleCategoryClick(
                                                      category,
                                                      section,
                                                      item,
                                                      close
                                                    )
                                                  }
                                                  className="cursor-pointer hover:text-gray-800"
                                                >
                                                  {item.name}
                                                </p>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </Popover.Panel>
                          </Transition>
                        </>
                      )}
                    </Popover>
                  ))}

                  {navigation.pages.map((page) => (
                    <a
                      key={page.name}
                      href={page.href}
                      className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      {page.name}
                    </a>
                  ))}
                </div>
              </Popover.Group>

              <div className="ml-auto flex items-center">
                <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:space-x-6">
                  {true ? (
                    <div>
                      <Avatar
                        className="text-white"
                        onClick={handleUserClick}
                        aria-controls={open ? "basic-menu" : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? "true" : undefined}
                        // onClick={handleUserClick}
                        sx={{
                          bgcolor: deepPurple[500],
                          color: "white",
                          cursor: "pointer",
                        }}
                      >
                      A
                      </Avatar>
                      {/* <Button
                        id="basic-button"
                        aria-controls={open ? "basic-menu" : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? "true" : undefined}
                        onClick={handleUserClick}
                      >
                        Dashboard
                      </Button> */}
                      <Menu
                        id="basic-menu"
                        anchorEl={anchorEl}
                        open={openUserMenu}
                        onClose={handleCloseUserMenu}
                        MenuListProps={{
                          "aria-labelledby": "basic-button",
                        }}
                      >
                        <MenuItem onClick={()=>navigate("/account/order")}>
                           My Orders
                        </MenuItem>
                        <MenuItem >Logout</MenuItem>
                      </Menu>
                    </div>
                  ) : (
                    <Button
                      onClick={handleOpen}
                      className="text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      Signin
                    </Button>
                  )}
                </div>

                {/* Search */}
                <div className="flex items-center lg:ml-6">
                
                  <p  className="p-2 text-gray-400 hover:text-gray-500">
                    <span className="sr-only">Search</span>
                    
                    <MagnifyingGlassIcon
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </p>
                </div>

                {/* Cart */}
                <div className="ml-4 flow-root lg:ml-6">
                  <Button
                 
                    className="group -m-2 flex items-center p-2"
                  >
                    <ShoppingBagIcon
                      className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                      aria-hidden="true"
                    />
                    <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                     2
                    </span>
                    <span className="sr-only">items in cart, view bag</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
     
    </div>
  );
}
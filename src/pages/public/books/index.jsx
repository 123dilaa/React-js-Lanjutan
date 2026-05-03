export default function Books() {
    return (
      <section className="bg-gray-50 py-12 dark:bg-gray-900">
        <div className="mx-auto max-w-screen-xl px-4">
  
          {/* GRID */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  
            {/* CARD */}
            {[1,2,3,4].map((item) => (
              <div
                key={item}
                className="flex flex-col rounded-xl border bg-white shadow-sm hover:shadow-md transition overflow-hidden dark:bg-gray-800"
              >
                
                {/* IMAGE */}
                <div className="h-56 flex items-center justify-center bg-gray-100">
                  <img
                    src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/imac-front.svg"
                    className="h-40 object-contain"
                    alt=""
                  />
                </div>
  
                {/* CONTENT */}
                <div className="flex flex-col flex-1 p-5">
  
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                    Apple iMac 27", Retina 5K Display
                  </h3>
  
                  <p className="text-sm text-gray-500 mt-2">
                    Best Price • Fast Delivery
                  </p>
  
                  {/* PUSH KE BAWAH */}
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                      $1,699
                    </span>
  
                    <button className="bg-indigo-700 hover:bg-indigo-800 text-white px-4 py-2 rounded-lg text-sm">
                      Add to cart
                    </button>
                  </div>
  
                </div>
              </div>
            ))}
  
          </div>
  
          {/* BUTTON */}
          <div className="text-center mt-10">
            <button className="border px-6 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              Show more
            </button>
          </div>
  
        </div>
      </section>
    );
  }
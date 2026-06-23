import { HeartIcon, PlaneIcon, TagIcon } from "lucide-react";

export default function Page() {
  return (
    <div className="p-4">
      <p className="text-2xl">Saved</p>
      <br />
      <br />
      <div>
        <div className="relative inline-block w-100 overflow-hidden rounded-2xl align-top">
          <div className="absolute h-full w-full">
            <div className="h-full w-full">
              <img
                src="/images/mid-forest nature place.jpg"
                alt="/images/mid-forest nature place.jpg"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="relative">
            <div className="bg-black-10 p-4">
              <div className="text-right">
                <button className="rounded-full p-2 text-orange-600">
                  <HeartIcon />
                </button>
              </div>

              <div className="h-44"></div>

              <div>
                <div>
                  <p className="text-2xl font-semibold text-white">New York</p>
                  <p className="text-white">Economy</p>
                </div>

                <br />

                <div>
                  <div className="inline-block text-white">
                    <TagIcon />
                    &nbsp;
                    <p className="inline-block">
                      <span>from</span>
                      &nbsp;
                      <span className="font-semibold">$120</span>
                    </p>
                  </div>
                  &nbsp; &nbsp;
                  <div className="inline-block text-white">
                    <PlaneIcon />
                    &nbsp;
                    <p className="inline-block font-semibold">JFK</p>
                  </div>
                </div>

                <br />

                <div>
                  <button className="w-full rounded-full p-3">
                    Search Flight
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        &nbsp; &nbsp;
        <div className="bg-mountain inline-block w-100 overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat align-top text-white">
          <div className="bg-black-10 p-4">
            <div className="text-right">
              <button className="rounded-full p-2 text-orange-600">
                <HeartIcon />
              </button>
            </div>

            <div className="h-44"></div>

            <div>
              <div>
                <p className="text-2xl font-semibold text-white">New York</p>
                <p className="text-white">Economy</p>
              </div>

              <br />

              <div>
                <div className="inline-block text-white">
                  <TagIcon />
                  &nbsp;
                  <p className="inline-block">
                    <span>from</span>
                    &nbsp;
                    <span className="font-semibold">$120</span>
                  </p>
                </div>
                &nbsp; &nbsp;
                <div className="inline-block text-white">
                  <PlaneIcon />
                  &nbsp;
                  <p className="inline-block font-semibold">JFK</p>
                </div>
              </div>

              <br />

              <div>
                <button className="w-full rounded-full p-3">
                  Search Flight
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <br />
      <div>
        <div className="inline-block w-100 rounded-2xl border p-3 align-top">
          <div>
            <div className="h-44 w-44 overflow-hidden rounded-2xl">
              <img
                src="/images/bertvthul-avenue-815297_640.jpg"
                alt="/images/bertvthul-avenue-815297_640.jpg"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <br />
          <div className="p-3">
            <div>
              <p className="text-2xl font-semibold">San Francisco</p>
              <p className="text-gray-500">Premium Economy</p>
            </div>
            <br />
            <div>
              <div className="inline-block">
                <TagIcon />
                &nbsp;
                <p className="inline-block">
                  <span>from</span>
                  &nbsp;
                  <span className="font-semibold">$240</span>
                </p>
              </div>
              &nbsp;
              <div className="inline-block">
                <PlaneIcon />
                <p className="inline-block font-semibold">SFO</p>
              </div>
            </div>
            <br />
            <div className="">
              <div className="w-80p inline-block align-top">
                <button className="w-full rounded-full p-3">
                  Search Flight
                </button>
              </div>

              <div className="w-20p inline-block text-right align-top">
                <button className="rounded-full p-2 text-red-700">
                  <HeartIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
        &nbsp; &nbsp;
      </div>

      <div>
        <div className="flex flex-col overflow-hidden rounded-2xl bg-[url('/images/bertvthul-avenue-815297_640.jpg')] bg-cover bg-center bg-no-repeat">
          <div className="flex flex-1 flex-col justify-between bg-black/20">
            <div className="flex justify-end p-4">
              <button className="rounded-full border p-2 backdrop-blur-xs">
                <HeartIcon />
              </button>
            </div>

            <div className="flex flex-col gap-3 p-3 backdrop-blur-xs">
              <div className="flex flex-col">
                <p className="text-3xl font-semibold">New York</p>
                <p>Economy</p>
              </div>

              <div className="flex gap-4">
                <div className="flex gap-2">
                  <TagIcon />
                  <p>
                    <span>from</span>
                    &nbsp;
                    <span className="text-lg">$120</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <PlaneIcon />
                  <p>JFK</p>
                </div>
              </div>

              <button className="rounded-full bg-white p-2 text-sm font-medium text-black transition-colors duration-200 hover:bg-black hover:text-white">
                Search Flight
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

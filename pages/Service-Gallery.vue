<template>
  <div class="p-8 flex mx-36">
    <div class="flex-1">
      <h1 class="text-3xl font-bold my-9 text-[#7A7363] uppercase">
        {{ $t("fullDayTour") }}
      </h1>
      <div class="grid grid-cols-2 gap-5 mb-4">
        <img
          src="/assets/Images/tour-organizer-tajikistan.jpg"
          alt="Safari Image"
          class="w-full height object-cover"
        />
        <div class="grid grid-cols-1 gap-4">
          <img
            src="/assets/Images/view-from-a-homestay.jpg"
            alt="Safari Image"
            class="w-72 h-40 object-cover relative"
          />
          <img
            src="/assets/Images/tour-organizer-tajikistanz.jpg"
            alt="Safari Image"
            class="w-72 h-40 object-cover"
          />
          <NuxtLink to="/OurGallery" class="absolute mt-32"
            ><div
              class="w-72 h-40 bg-black bg-opacity-50 flex justify-center items-center text-white text-2xl my-12"
            >
              +12
            </div></NuxtLink
          >
        </div>
      </div>
      <div>
        <h2 class="text-xl font-bold mb-2 text-[#7A7363]">
          {{ $t("pricePerVehicle") }}
        </h2>
        <table class="w-96 text-left border-collapse">
          <thead>
            <tr>
              <th class="border-b-2 p-2">{{ $t("person") }}</th>
              <th class="border-b-2 p-2">{{ $t("buggy") }}</th>
              <th class="border-b-2 p-2">{{ $t("quad") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border-b p-2">1</td>
              <td class="border-b p-2">100 $</td>
              <td class="border-b p-2">80 $</td>
            </tr>
            <tr>
              <td class="border-b p-2">2</td>
              <td class="border-b p-2">190 $</td>
              <td class="border-b p-2">150 $</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="w-1/3 pl-10 mt-24">
      <h2 class="text-xl font-bold mb-4 text-[#7A7363]">
        {{ $t("popular-tours") }}
      </h2>
      <div class="space-y-4">
        <div class="flex items-center">
          <NuxtLink to="/Excursion">
            <img
              src="/assets/Images/Background.png"
              alt="Tour Image"
              class="w-24 h-16 object-cover"
          /></NuxtLink>
          <div class="ml-4">
            <h3 class="text-md font-bold">{{ $t("guided-desert-quad") }}</h3>
            <div class="flex items-center text-gray-600 text-sm">
              <span class="mr-2">{{ $t("hour-span") }}</span>
              <span class="mr-2">|</span>
              <span>$ 299</span>
            </div>
          </div>
        </div>
        <hr />
        <div class="flex items-center">
          <NuxtLink to="/Excursion">
            <img
              src="/assets/Images/alles-schon.jpg"
              alt="Tour Image"
              class="w-24 h-16 object-cover"
          /></NuxtLink>
          <div class="ml-4">
            <h3 class="text-md font-bold">{{ $t("guided-desert-quad") }}</h3>
            <div class="flex items-center text-gray-600 text-sm">
              <span class="mr-2">{{ $t("hour-span") }}</span>
              <span class="mr-2">|</span>
              <span>$ 299</span>
            </div>
          </div>
        </div>
        <hr />
        <div class="flex items-center">
          <NuxtLink to="/Excursion">
            <img
              src="/assets/Images/murmel.jpg"
              alt="Tour Image"
              class="w-24 h-16 object-cover"
          /></NuxtLink>
          <div class="ml-4">
            <h3 class="text-md font-bold">{{ $t("guided-desert-quad") }}</h3>
            <div class="flex items-center text-gray-600 text-sm">
              <span class="mr-2">{{ $t("hour-span") }}</span>
              <span class="mr-2">|</span>
              <span>$ 299</span>
            </div>
          </div>
        </div>
        <hr />
        <div class="flex items-center">
          <NuxtLink to="/Excursion">
            <img
              src="/assets/Images/pamir-truck.jpg"
              alt="Tour Image"
              class="w-24 h-16 object-cover"
          /></NuxtLink>
          <div class="ml-4">
            <h3 class="text-md font-bold">{{ $t("guided-desert-quad") }}</h3>
            <div class="flex items-center text-gray-600 text-sm">
              <span class="mr-2">{{ $t("hour-span") }}</span>
              <span class="mr-2">|</span>
              <span>$ 299</span>
            </div>
          </div>
        </div>
        <hr />
        <div class="flex items-center">
          <NuxtLink to="/Excursion">
            <img
              src="/assets/Images/car-rent.jpg"
              alt="Tour Image"
              class="w-24 h-16 object-cover"
          /></NuxtLink>
          <div class="ml-4">
            <h3 class="text-md font-bold">{{ $t("guided-desert-quad") }}</h3>
            <div class="flex items-center text-gray-600 text-sm">
              <span class="mr-2">{{ $t("hour-span") }}</span>
              <span class="mr-2">|</span>
              <span>$ 299</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="px-8 pb-8 mx-36 w-1/2">
    <h1 class="text-3xl font-bold mb-4 text-[#7A7363]" :id="theTerms">
      {{ $t("service-description") }}
    </h1>
    <p class="mb-4">
      {{ $t("service-description-1") }}
    </p>
    <p class="mb-4">
      {{ $t("service-description-2") }}
    </p>
    <p class="mb-4">{{ $t("service-description-3") }}</p>
    <p class="mb-4 w-10/12">
      {{ $t("service-description-4") }}
    </p>
    <p class="mb-4 w-5/6">
      {{ $t("service-description-5") }}
    </p>
    <h2 class="text-2xl font-bold mb-4 text-[#7A7363]">
      {{ $t("good-before-tour") }}
    </h2>
    <ul class="list-disc list-inside mb-4">
      <li>
        {{ $t("good-before-tour-1") }}
      </li>
      <li>{{ $t("good-before-tour-2") }}</li>
      <li class="w-2/3">
        {{ $t("good-before-tour-3") }}
      </li>
      <li>
        {{ $t("good-before-tour-4") }}
      </li>
      <li>
        {{ $t("good-before-tour-5") }}
      </li>
    </ul>
    <h2 class="text-2xl font-bold mb-4 text-[#7A7363]">{{ $t("included") }}</h2>
    <ul class="list-disc list-inside mb-4">
      <li>{{ $t("included-1") }}</li>
      <li>{{ $t("included-2") }}</li>
      <li>{{ $t("included-3") }}</li>
      <li>{{ $t("included-4") }}</li>
      <li>{{ $t("included-5") }}</li>
      <li>{{ $t("included-6") }}</li>
    </ul>
    <h2 class="text-2xl font-bold mb-4 text-[#7A7363]">
      {{ $t("not-suitable-for") }}
    </h2>
    <ul class="list-disc list-inside mb-4">
      <li>{{ $t("not-suitable-for-1") }}</li>
      <li>{{ $t("not-suitable-for-2") }}</li>
      <li>{{ $t("not-suitable-for-3") }}</li>
      <li>{{ $t("not-suitable-for-4") }}</li>
    </ul>
    <h2 class="text-2xl font-bold mb-4 text-[#7A7363]">
      {{ $t("pick-up-service") }}
    </h2>
    <ul class="list-disc list-inside mb-4">
      <li>{{ $t("pick-up-service-1") }}</li>
      <li class="w-5/6">
        {{ $t("pick-up-service-2") }}
      </li>
      <li class="w-5/6">
        {{ $t("pick-up-service-3") }}
      </li>
      <li class="w-5/6">
        {{ $t("pick-up-service-4") }}
      </li>
    </ul>
    <h2 class="text-2xl font-bold mb-4 text-[#7A7363]">
      {{ $t("cancellation-policy") }}
    </h2>
    <p class="mb-4">
      {{ $t("cancellation-policy-1") }}
    </p>
    <p class="mb-10 text-[#7A7363]">
      {{ $t("cancellation-policy-2")
      }}<span class="underline ml-2"
        ><NuxtLink to="/FAQ">
          {{ $t("cancellation-policy-span") }}</NuxtLink
        ></span
      >
    </p>
    <NuxtLink to="/SignIn">
      <button
      class="px-6 py-2 bg-[#7A7363] text-white hover:text-[#54492d] hover:bg-gray-100"
    >
      {{ $t("book-now") }}
    </button>
    </NuxtLink>
  </div>
</template>

<script>
export default {
  name: "QuadDesertSafari",
};
</script>

<style scoped>
.height {
  height: 336px;
}
</style>

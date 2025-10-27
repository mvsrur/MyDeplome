<template>
  <header class="text-gray-900 body-font bg-[#7A7363]">
  <div class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <NuxtLink to="/Index" class="w-14 h-8 flex items-center justify-center">
      <img src="../assets/Images/white-Pamir-travel-logo.png" class="mt-2" alt="">
      </NuxtLink>
    <nav class="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
      <NuxtLink to="/Index" class="uppercase mr-10 hover:text-gray-900">{{ $t("home") }}</NuxtLink>
        <NuxtLink to="/Excursion" class="uppercase mr-10 hover:text-gray-900">{{ $t("book-omline") }}</NuxtLink>
        <NuxtLink to="/Service-Gallery" class="uppercase mr-10 hover:text-gray-900">{{ $t("gallery") }}</NuxtLink>
        <NuxtLink to="/Contact" class="uppercase mr-10 hover:text-gray-900">{{ $t("contact-us") }}</NuxtLink>
        <NuxtLink to="/FAQ" class="uppercase mr-10 hover:text-gray-900">{{ $t("faq") }}</NuxtLink>
    </nav>
    <button class="inline-flex items-center bg-gray-100 border-0 py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0">+ 992 888832366
    </button>
  </div>
</header>
</template>

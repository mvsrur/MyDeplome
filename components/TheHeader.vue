<template>
  <header class="text-gray-900 body-font bg-[#fff] shadow-lg">
    <div
      class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center"
    >
      <NuxtLink to="/Index" class="w-14 h-8 flex items-center justify-center">
        <img
          src="../assets/Images/no-backgrd-Masrur-Pamir-travel-logo.png"
          class="mt-2"
          alt=""
        />
      </NuxtLink>
      <nav
        class="md:ml-96 md:mr-auto flex flex-wrap items-center text-base justify-between"
      >
        <NuxtLink
          :class="{ 'nav-link': true, active: isActive('/Index') }"
          to="/Index"
          class="uppercase mr-16 hover:text-gray-900"
          >{{ $t("home") }}
        </NuxtLink>
        <NuxtLink
          :class="{ 'nav-link': true, active: isActive('/Excursion') }"
          to="/Excursion"
          class="uppercase mr-16 hover:text-gray-900"
          >{{ $t("book-omline") }}
        </NuxtLink>
        <NuxtLink
          :class="{ 'nav-link': true, active: isActive('/Service-Gallery') }"
          to="/Service-Gallery"
          class="uppercase mr-16 hover:text-gray-900"
          >{{ $t("gallery") }}</NuxtLink
        >
        <NuxtLink
          :class="{ 'nav-link': true, active: isActive('/Contact') }"
          to="/Contact"
          class="uppercase mr-16 hover:text-gray-900"
          >{{ $t("contact-us") }}</NuxtLink
        >
        <NuxtLink
          :class="{ 'nav-link': true, active: isActive('/FAQ') }"
          to="/FAQ"
          class="uppercase mr-16 hover:text-gray-900"
          >{{ $t("faq") }}</NuxtLink
        >
      </nav>
      <NuxtLink to="/SignIn">
        <button
          type="sign up"
          class="text-white bg-[#7A7363] hover:bg-[#6b6658] focus:ring-4 focus:outline-none focus:ring-[#5e594d] font-medium rounded-lg text-sm  sm:w-auto mr-5 px-5 py-2.5 text-center dark:bg-[#7A7363] dark:hover:bg-[#6b6658] dark:focus:ring-[#5e594d]"
        >
          {{ $t("sign-up") }}
        </button>
      </NuxtLink>
      <select class="rounded-lg" v-model="locale" :value="locale" id="">
        <!-- <option value="tj">TJ</option> -->
        <option value="ru">RU</option>
        <option value="en">EN</option>
      </select>
    </div>
  </header>
</template>



<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

const language = ref("ru");
const { locale, setLocale } = useI18n();
const route = useRoute();

const isActive = (path) => {
  return route.path === path;
};
</script>



<style scoped>
.nav-link {
  position: relative;
}

.nav-link.active {
  color: #7a7363;
  font-weight: bold;
}

.nav-link::after {
  content: "";
  display: block;
  width: 0;
  height: 2px;
  background: #7a7363;
  transition: width 0.3s;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link.active::after {
  width: 100%;
}

select.rounded-lg {
  border-radius: 0.5rem;
}

select.rounded-lg option:hover,
select.rounded-lg option:focus {
  background-color: #7a7363;
  border-color: #7a7363;
}

select.rounded-lg:focus {
  border-color: #7a7363;
  box-shadow: 0 0 0 3px rgba(122, 115, 99, 0.4);
}
</style>

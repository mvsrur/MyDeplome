<template>
  <section class="text-gray-600 body-font relative">
    <div class="flex h-full w-full">
      <div class="w-1/3 bg-gray-300 flex flex-col">
        <img
          alt="ecommerce"
          class="w-full h-72 object-cover opacity-50"
          src="../assets/Images/alles-schon.jpg"
        />
        <div
          class="absolute inset-0 flex flex-col items-start justify-center text-white p-32 space-y-4"
        >
          <h1 class="text-2xl font-bold">Pamir Traveller</h1>
          <p class="text-xl">
            {{ $t("street-name") }},
            {{ $t("region") }}<br />
            + 992 933362017<br />
            + 992 888832366<br />
            mamadshoev02@gmail.com
          </p>
          <div class="flex space-x-4">
            <a href="https://twitter.com" target="_blank">
              <img
                src="/assets/Images/twitter.png"
                alt="Twitter"
                class="h-8 w-8"
              />
            </a>
            <a href="https://facebook.com" target="_blank">
              <img
                src="/assets/Images/facebook-vector.png"
                alt="Facebook"
                class="h-8 w-8"
              />
            </a>
          </div>
        </div>
      </div>
      <div class="w-2/3 bg-gray-300 relative">
        <iframe
          width="100%"
          height="100%"
          class="absolute inset-0"
          frameborder="0"
          title="map"
          marginheight="0"
          marginwidth="0"
          scrolling="no"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25089.854627929613!2d73.981461292782!3d38.18128873495914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ea591f94eb9d21%3A0x412a1caf98366619!2sMurghab%2C%20Tajikistan!5e0!3m2!1sen!2sus!4v1717674085040!5m2!1sen!2sus"
          style="filter: grayscale(0) contrast(1.2) opacity(1)"
        ></iframe>
      </div>
    </div>
  </section>
</template>

<style>
html,
body,
#app {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>

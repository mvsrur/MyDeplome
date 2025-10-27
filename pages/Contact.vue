<template>
  <div>
    <div class="flex flex-col lg:flex-row items-start">
      <div class="w-full lg:w-1/2 p- ml-32 mt-14 bg-white text-[#7A7363]">
        <h2 class="text-3xl font-bold mb-5">Pamir Traveller</h2>
        <p class="text-2xl font-semibold mb-4">+ 992 933362017</p>
        <p class="text-2xl font-semibold mb-4">+ 992 888832366</p>
        <p class="text-2xl mb-6">mamadshoev02@gmail.com</p>
        <p class="text-3xl mb-6">
          {{ $t("street-name") }},<br>
          {{ $t("region") }}
        </p>
        <div class="flex space-x-4">
          <a href="#"><img src="/assets/Images/twitter-brown.png" alt="Twitter" class="w-6 h-6"></a>
          <a href="#"><img src="/assets/Images/facebook-brown.png" alt="Facebook" class="w-6 h-6"></a>
        </div>
      </div>
      <!-- Image -->
      <div class="w-full height">
        <img src="/assets/Images/016.jpg" alt="Safari Image" class="w-full h-full">
      </div>
    </div>
    <!-- Map -->
    <div class="w-full h-80">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25089.854627929613!2d73.981461292782!3d38.18128873495914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ea591f94eb9d21%3A0x412a1caf98366619!2sMurghab%2C%20Tajikistan!5e0!3m2!1sen!2sus!4v1717674085040!5m2!1sen!2sus"
        width="100%"
        height="100%"
        frameborder="0"
        style="filter: grayscale(0) contrast(1.2) opacity(1) border(2)"
        aria-hidden="false"
        tabindex="0">
      </iframe>
    </div>
  </div>
</template>

<script>

export default {
  name: 'ContactInformation'
}
</script>

<style scoped>
.height {
  height: 450px;
  object-fit: contain;
}
</style>

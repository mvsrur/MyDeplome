<template>
  <div class="py-8 max-w-4xl mx-auto pb-14">
    <h2 class="text-3xl font-bold text-center my-7 text-[#7A7363]">{{ $t("faq-title") }}</h2>
    <div v-for="(faq, index) in faqs" :key="index" class="border-b border-gray-200">
      <button
        @click="toggleFAQ(index)"
        class="w-full text-left py-4 px-2 text-[#7A7363] focus:outline-none flex justify-between items-center"
      >
        <span :class="{'font-semibold': faq.isOpen}">{{ $t(`faqs.questions[${faq.question}]`) }}</span>
        <span>
          <svg v-if="faq.isOpen" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div v-if="faq.isOpen" class="py-4 px-2 text-gray-700">
        <span v-html="formatAnswer(faq.answer, index)"></span>
      </div>
    </div>
  </div>

  <!-- MapAndContact -->
  <MapAndContact/>
</template>

<script>
export default {
  data() {
    return {
      faqs: [
        { question: 0, answer: 0, isOpen: false },  
        { question: 1, answer: 1, isOpen: false },  
        { question: 2, answer: 2, isOpen: false },
        { question: 3, answer: 3, isOpen: false },
        { question: 4, answer: 4, isOpen: false },
        { question: 5, answer: 5, isOpen: false },
        { question: 6, answer: 6, isOpen: false }
      ]
    };
  },
  methods: {
    toggleFAQ(index) {
      this.faqs[index].isOpen = !this.faqs[index].isOpen;
    },
    formatAnswer(answerIndex, faqIndex) {
      let answer = this.$t(`faqs.answers[${answerIndex}]`);
      if (faqIndex === 1) {
        return answer.replace(/,/g, ',<br/>');
      }
      return answer;
    }
  }
};
</script>

<style scoped>
/* Custom styles if needed */
</style>

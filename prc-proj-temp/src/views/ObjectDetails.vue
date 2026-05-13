<template>
    <div class="container my-5">

        <div v-if="store.loading">
            <p class="text-center">Loading datas.......</p>
        </div>



        <div v-else-if="store.error">
            <p class="text-center">ERROR! - Check the JSON server!</p>
        </div>



        <div v-else-if="store.object" class="card p-4">
            <div class="row">
                <div class="col-md-4">
                    <img :src="store.object.cover" :alt="store.object.title" class="img-fluid rounded">
                </div>
                <div class="col-md-8">
                    <h1>{{ store.object.title }}</h1>
                    <h4 class="text-muted">{{ store.object.author }}</h4>
                    <p class="mt-4">{{ store.object.description }}</p>
                </div>
            </div>
        </div>
    </div>
</template>



<script setup>
import { useObjectStore } from '@/stores/counter';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

const store = useObjectStore()
const route = useRoute()

onMounted(() => {store.fetchObjectsById(route.params.id)})
</script>
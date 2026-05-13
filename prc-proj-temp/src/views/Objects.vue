<template>
    <h1 class="text-center">Object-list</h1>

    <div class="container my-5">
        <div v-if="store.loading">
            <p class="container">Loading datas.......</p>
        </div>



        <div v-else-if="store.error">
            <p class="container">ERROR! - Check the JSON server!</p>
        </div>



        <div v-else class="row g-4 my-2 p-2">
            <div v-for="o in store.objects" :key="o.id" class="col-12 col-md-6 col-lg-3">
                <div class="card h-100">
                <img :src="o.cover" class="card-img-top" :alt="o.title">
                    <div class="card-body">
                        <h5 class="card-title">{{o.title}}</h5>
                        <p class="card-text">{{ o.author }}</p>
                        <button class="btn btn-primary" @click="handleDetails(o.id)">Read more</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>



<script setup>
import { useObjectStore } from '@/stores/counter';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()
const store = useObjectStore()

onMounted(() => {store.fetchObjects()})

function handleDetails(id){
    router.push('/objects/' + id)
    console.log(id)
}
</script>


<style>
.card-img-top{
    width: 100%;
    height: 300px;
    object-fit: contain;
}
</style>
<template>
    <div tabindex="-1"
        class="tu-btn-group flex items-center w-full rounded-md 
        border border-input text-sm ring-offset-background 
        placeholder:text-muted-foreground focus-visible:outline-none
        disabled:cursor-not-allowed disabled:opacity-50 h-9 px-0.5">
        <slot></slot>
    </div>
</template>
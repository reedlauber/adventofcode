package day04

import (
	"fmt"
	// "slices"

	"github.com/spf13/cobra"
)

var Step2Cmd = &cobra.Command{
  Use:   "step2",
  Short: "Runs AoC solutions for 2024, day 4, step 2",
  Run: func(c *cobra.Command, args []string) {
		fmt.Println("2024, Day 4, Step 2")
  },
}
